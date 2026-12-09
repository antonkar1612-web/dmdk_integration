#!/usr/bin/env python3
"""sync_project_rag.py — синхронизация KB project_v1 с docs/project/.

Запускать после изменения docs/project/*.md:
    python3 scripts/sync_project_rag.py

Скрипт:
1. Собирает все .md из docs/project/ (кроме review/ и iterations/)
2. Создаёт или пересоздаёт KB project_v1 с bge-m3, chunk_size=2000
3. Загружает файлы по одному с паузами (защита от 429)
4. Ждёт готовности
5. Создаёт flow project_rag, если его нет (или переиспользует)
"""
import os
import sys
import time
import json
import requests

KEY = os.getenv("LANGFLOW_API_KEY", "sk-DPX3t_ddBN2ggDfIz4VRc5IP2qsPdcHwCNrI5A_vSmw")
BASE = "http://127.0.0.1:7860"
H_JSON = {"x-api-key": KEY, "Content-Type": "application/json"}
H = {"x-api-key": KEY}
KB = "project_v1"
FLOW_NAME = "project_rag"
SRC = "/root/server-services/services/dmdk_integration/docs/project"
TEMPLATE_FLOW = "efa1ca4d-d1a0-45dd-aa0b-286d8f0e8141"  # architecture_rag

def log(msg): print(msg, flush=True)

def collect_files():
    files = []
    for root, dirs, fnames in os.walk(SRC):
        if "/review" in root or "/iterations" in root:
            continue
        for fn in fnames:
            if fn.endswith(".md"):
                files.append(os.path.join(root, fn))
    files.sort()
    return files

def create_kb():
    # Удаляем старую
    r = requests.delete(f"{BASE}/api/v1/knowledge_bases/{KB}", headers=H, timeout=15)
    if r.status_code == 200:
        log(f"  удалена старая KB {KB}")
    r = requests.post(f"{BASE}/api/v1/knowledge_bases/",
        headers=H_JSON,
        json={"name": KB, "embedding_provider": "OpenAI Compatible",
              "embedding_model": "bge-m3", "chunk_size": 2000, "chunk_overlap": 200},
        timeout=30)
    if r.status_code not in (200, 201):
        raise RuntimeError(f"create KB: HTTP {r.status_code}: {r.text[:300]}")
    log(f"  создана KB {KB}")

def upload_files(files):
    ok, fail = 0, 0
    for i, fp in enumerate(files, 1):
        rel = os.path.relpath(fp, SRC)
        sz = os.path.getsize(fp)
        try:
            with open(fp, "rb") as f:
                r = requests.post(
                    f"{BASE}/api/v1/knowledge_bases/{KB}/ingest",
                    headers=H,
                    files={"files": (rel, f, "text/markdown")},
                    data={"source_name": rel, "chunk_size": "2000", "chunk_overlap": "200"},
                    timeout=120,
                )
            if r.status_code in (200, 201):
                ok += 1
                log(f"  [{i:2d}/{len(files)}] OK  {sz:>6}B  {rel}")
            else:
                fail += 1
                log(f"  [{i:2d}/{len(files)}] FAIL {sz:>6}B  {rel}: HTTP {r.status_code}")
        except Exception as e:
            fail += 1
            log(f"  [{i:2d}/{len(files)}] EXC  {sz:>6}B  {rel}: {e}")
        time.sleep(3)
    return ok, fail

def wait_ready(max_wait=180):
    prev = 0
    last = {}
    t0 = time.time()
    while time.time() - t0 < max_wait:
        r = requests.get(f"{BASE}/api/v1/knowledge_bases/{KB}", headers=H, timeout=15)
        d = r.json()
        ch = d.get("chunks", 0) or 0
        st = d.get("status")
        last = d
        if st == "ready" and ch == prev and prev > 0:
            break
        prev = ch
        time.sleep(3)
    return last

def find_or_create_flow():
    # Ищем существующий flow по имени
    r = requests.get(f"{BASE}/api/v1/flows/?get_all=true", headers=H_JSON, timeout=15)
    for f in r.json():
        if f["name"] == FLOW_NAME:
            log(f"  flow {FLOW_NAME!r} уже существует: id={f['id']}")
            # Обновляем Knowledge.knowledge_base на всякий случай
            r = requests.get(f"{BASE}/api/v1/flows/{f['id']}", headers=H_JSON, timeout=15)
            flow = r.json()
            for n in flow["data"]["nodes"]:
                if n["id"].startswith("Knowledge"):
                    n["data"]["node"]["template"]["knowledge_base"]["value"] = KB
            r = requests.patch(f"{BASE}/api/v1/flows/{f['id']}", headers=H_JSON,
                              json={"data": flow["data"]}, timeout=30)
            if r.status_code in (200, 201, 204):
                log(f"  flow обновлён (Knowledge={KB})")
            return f["id"]

    # Создаём копию из шаблона
    log(f"  создаю flow {FLOW_NAME!r} из шаблона")
    import uuid
    r = requests.get(f"{BASE}/api/v1/flows/{TEMPLATE_FLOW}", headers=H_JSON, timeout=15)
    flow = r.json()
    flow["name"] = FLOW_NAME
    flow["description"] = "RAG по проектной документации dmdk_integration"
    for n in flow["data"]["nodes"]:
        if n["id"].startswith("Knowledge"):
            n["data"]["node"]["template"]["knowledge_base"]["value"] = KB
            n["data"]["node"]["template"]["top_k"]["value"] = 7
            n["data"]["node"]["template"]["search_query"]["value"] = ""
    id_map = {}
    for n in flow["data"]["nodes"]:
        old = n["id"]
        prefix = old.split("-")[0]
        new = f"{prefix}-{uuid.uuid4().hex[:5]}"
        id_map[old] = new
        n["id"] = new
    for e in flow["data"]["edges"]:
        e["source"] = id_map.get(e["source"], e["source"])
        e["target"] = id_map.get(e["target"], e["target"])
        e["id"] = f"reactflow__edge-{e['source']}-{e['target']}"
    for k in ("id", "user_id", "create_at", "updated_at", "folder_id",
              "is_component", "webhook", "access_type", "tenant_id",
              "business_id", "creator_id"):
        flow.pop(k, None)
    r = requests.post(f"{BASE}/api/v1/flows/", headers=H_JSON, json=flow, timeout=30)
    if r.status_code not in (200, 201):
        raise RuntimeError(f"create flow: HTTP {r.status_code}: {r.text[:300]}")
    return r.json()["id"]

def main():
    log("=== sync_project_rag.py ===")
    files = collect_files()
    log(f"\n1. Файлов в docs/project/: {len(files)}")
    if not files:
        log("Нет файлов — нечего синхронизировать")
        return 1

    log(f"\n2. Пересоздание KB {KB}")
    create_kb()

    log(f"\n3. Загрузка файлов")
    ok, fail = upload_files(files)
    log(f"   Итого: {ok} OK, {fail} FAIL")
    if fail > 0:
        log(f"   ⚠️ Есть ошибки загрузки, но продолжаем")

    log(f"\n4. Ожидание готовности")
    d = wait_ready()
    log(f"   status={d.get('status')!r}, chunks={d.get('chunks')}, words={d.get('words')}")

    log(f"\n5. Flow {FLOW_NAME!r}")
    flow_id = find_or_create_flow()
    log(f"   id={flow_id}")

    # Сохраняем ID для справки
    with open("/tmp/project_rag_flow_id.txt", "w") as f:
        f.write(flow_id)

    log(f"\n=== Готово ===")
    log(f"  KB: {KB} ({d.get('chunks')} чанков)")
    log(f"  Flow: {FLOW_NAME} (id={flow_id})")
    return 0

if __name__ == "__main__":
    sys.exit(main())
