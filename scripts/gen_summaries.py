import os, re, requests, time, sqlite3, glob, json

KEY = "sk-DPX3t_ddBN2ggDfIz4VRc5IP2qsPdcHwCNrI5A_vSmw"
BASE = "http://127.0.0.1:7860"
H = {"x-api-key": KEY}
KB = "dmdk_v5"
SRC = "/root/server-services/services/dmdk_integration/knowledge/docs_split"

# --- 1. Уже загруженные summary ---
r = requests.get(f"{BASE}/api/v1/knowledge_bases/{KB}", headers=H, timeout=15)
kb_id = r.json()["id"]
sqlite_paths = glob.glob(f"/root/server-services/langflow/langflow_data/.langflow/knowledge_bases/sqlite/*/{kb_id}/*/vectors.sqlite3")
db = sqlite3.connect(sqlite_paths[0])
already = set()
for (m,) in db.execute("SELECT DISTINCT metadata FROM chunks WHERE metadata LIKE '%__summary_%'").fetchall():
    try:
        d = json.loads(m) if isinstance(m, str) else m
        s = d.get("source") or ""
        if s.startswith("__summary_") and s.endswith("__.md"):
            method = s[len("__summary_"):-len("__.md")]
            already.add(method)
    except: pass
db.close()
print(f"=== Уже загружено summary: {len(already)} ===")
for m in sorted(already): print(f"  {m}")

# --- 2. Парсим все файлы, ищем описания методов ---
methods = {}  # method_name -> {summary, source_file}
method_pattern = re.compile(r'^##\s+([A-Z][A-Za-z]+)\s*$', re.M)
# Ищем только Send*/Check*/Get*
interesting = re.compile(r'^(Send|Check|Get)[A-Z]')

for root, dirs, files in os.walk(SRC):
    for fn in files:
        if not fn.endswith(".md"):
            continue
        fp = os.path.join(root, fn)
        with open(fp, encoding="utf-8") as f:
            content = f.read()
        # Найдём все `## MethodName`
        matches = list(method_pattern.finditer(content))
        for i, m in enumerate(matches):
            name = m.group(1)
            if not interesting.match(name):
                continue
            # Тело метода: от m.end() до следующего ## или конца
            start = m.end()
            end = matches[i+1].start() if i+1 < len(matches) else len(content)
            body = content[start:end].strip()
            if len(body) < 50:
                continue
            # Очистка
            clean = re.sub(r'[*_`#>|]', ' ', body)
            clean = re.sub(r'\s+', ' ', clean).strip()
            if len(clean) < 50:
                continue
            # Если уже есть — пропускаем, но если новый summary длиннее, обновим
            if name not in methods:
                methods[name] = {"summary": clean[:450], "source": os.path.relpath(fp, SRC)}
            else:
                # Обновим, если текущий из "3.x.x" файла (более специфичен)
                pass

print(f"\n=== Найдено методов Send*/Check*/Get*: {len(methods)} ===")
new_methods = [m for m in methods if m not in already]
print(f"  Новых для загрузки: {len(new_methods)}")

# --- 3. Загрузка ---
def upload_summary(method, info):
    summary_text = info["summary"]
    md_content = (
        f"# Метод {method} — краткое описание\n\n"
        f"**Метод {method}** — описание из документации ГИИС ДМДК.\n\n"
        f"**Назначение и применение:** {summary_text}\n\n"
        f"**Источник:** {info['source']}\n"
    )
    tmp = f"/tmp/__summary_{method}__.md"
    with open(tmp, "w") as f:
        f.write(md_content)
    try:
        with open(tmp, "rb") as f:
            r = requests.post(
                f"{BASE}/api/v1/knowledge_bases/{KB}/ingest",
                headers=H,
                files={"files": (f"__summary_{method}__.md", f, "text/markdown")},
                data={"source_name": f"__summary_{method}__.md",
                      "chunk_size": "2000", "chunk_overlap": "100"},
                timeout=120,
            )
        return r.status_code in (200, 201), r.status_code
    except Exception as e:
        return False, str(e)[:100]

ok, fail = 0, 0
fail_list = []
t0 = time.time()
for i, method in enumerate(new_methods, 1):
    success, info = upload_summary(method, methods[method])
    if success:
        ok += 1
        print(f"  [{i:2d}/{len(new_methods)}] OK  {method}")
    else:
        fail += 1
        fail_list.append((method, info))
        print(f"  [{i:2d}/{len(new_methods)}] FAIL {method}: {info}")
    time.sleep(3)

elapsed = time.time() - t0
print(f"\n=== Загрузка: {ok} OK, {fail} FAIL за {elapsed/60:.1f} мин ===")
if fail_list:
    for m, info in fail_list:
        print(f"  {m}: {info}")

# --- 4. Ждём и проверяем ---
print("\n=== Финальный chunks ===")
time.sleep(5)
r = requests.get(f"{BASE}/api/v1/knowledge_bases/{KB}", headers=H, timeout=15)
print(f"  chunks={r.json().get('chunks')}, status={r.json().get('status')!r}")
