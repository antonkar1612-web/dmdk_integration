import os, sys, json, requests, time, sqlite3, glob

if len(sys.argv) != 6:
    print("Usage: upload_changed.py <split_dir> <kb> <key> <base> <changed_json>")
    sys.exit(1)

SRC, KB, KEY, BASE, CHANGED_JSON = sys.argv[1:6]
H = {"x-api-key": KEY}

# Загружаем список изменённых
report_ts = CHANGED_JSON.split("_")[-1].replace(".json", "")
baseline = "/root/server-services/services/dmdk_integration/knowledge/baseline/docs_20261209"

# Проще: сравниваем split_dir с baseline, загружаем только различающиеся
def list_hashes(base):
    out = {}
    for root, dirs, files in os.walk(base):
        for f in files:
            if f.endswith(".md"):
                fp = os.path.join(root, f)
                rel = os.path.relpath(fp, base)
                import hashlib
                with open(fp, "rb") as fh:
                    out[rel] = hashlib.sha256(fh.read()).hexdigest()
    return out

old = list_hashes(baseline) if os.path.exists(baseline) else {}
new = list_hashes(SRC)
to_upload = [f for f in new if f not in old or old[f] != new[f]]

print(f"  Изменённых/новых: {len(to_upload)}")
if not to_upload:
    print("  ✅ Нечего загружать")
    sys.exit(0)

def get_chunks():
    r = requests.get(f"{BASE}/api/v1/knowledge_bases/{KB}", headers=H, timeout=15)
    return r.json().get("chunks", 0) or 0

ok, fail = 0, 0
for i, rel in enumerate(to_upload, 1):
    fp = os.path.join(SRC, rel)
    sz = os.path.getsize(fp)
    print(f"  [{i:2d}/{len(to_upload)}] {sz:>6}B  {rel[:60]}")
    prev_ch = get_chunks()
    for attempt in range(1, 4):
        try:
            with open(fp, "rb") as f:
                r = requests.post(
                    f"{BASE}/api/v1/knowledge_bases/{KB}/ingest",
                    headers=H,
                    files={"files": (rel, f, "text/markdown")},
                    data={"source_name": rel, "chunk_size": "2000", "chunk_overlap": "300"},
                    timeout=180,
                )
            if r.status_code in (200, 201):
                ok += 1
                break
            elif r.status_code == 429:
                time.sleep(15 * attempt)
            else:
                print(f"          HTTP {r.status_code}: {r.text[:100]}")
                fail += 1
                break
        except Exception as e:
            print(f"          {e}")
            if attempt < 3:
                time.sleep(10)
            else:
                fail += 1
    time.sleep(8)

print(f"\n  Итого: OK={ok}, FAIL={fail}")
