#!/usr/bin/env python3
"""v0_extract.py — извлечение кода из /tmp/v0_response.json."""
import json
import os
import sys
import requests

RESP_FILE = "/tmp/v0_response.json"
OUTDIR = sys.argv[1] if len(sys.argv) > 1 else "design/export/v0_01_queue"

with open(RESP_FILE) as f:
    d = json.load(f)

lv = d.get("latestVersion") or {}
files = lv.get("files") or []

print(f"=== Извлечение из latestVersion ===")
print(f"  version id: {lv.get('id')}")
print(f"  status: {lv.get('status')}")
print(f"  files: {len(files)}")

# Ссылки
demo_url = lv.get("demoUrl") or d.get("demo")
screenshot_url = lv.get("screenshotUrl")
web_url = d.get("webUrl") or d.get("url")
chat_id = d.get("id")

print(f"\n=== Ссылки ===")
print(f"  webUrl:     {web_url}")
print(f"  demoUrl:    {demo_url[:120] if demo_url else '—'}...")
print(f"  screenshot: {screenshot_url}")

# Сохраняем файлы
os.makedirs(OUTDIR, exist_ok=True)
for f in files:
    name = f.get("name", "unknown")
    content = f.get("content", "")
    safe_name = name.replace("/", "_")
    path = os.path.join(OUTDIR, safe_name)
    with open(path, "w") as fp:
        fp.write(content)
    print(f"  ✅ {name} ({len(content)} байт)")

# Сохраняем метаданные
meta = {
    "chat_id": chat_id,
    "web_url": web_url,
    "demo_url": demo_url,
    "screenshot_url": screenshot_url,
    "version_id": lv.get("id"),
    "files": [{"name": f.get("name"), "size": len(f.get("content", ""))} for f in files],
}
with open(os.path.join(OUTDIR, "_meta.json"), "w") as fp:
    json.dump(meta, fp, ensure_ascii=False, indent=2)
print(f"\n  Метаданные: {OUTDIR}/_meta.json")

# Скачиваем скриншот (нужен API key)
api_key = os.getenv("V0_API_KEY")
if api_key and screenshot_url:
    print(f"\n=== Скачивание скриншота ===")
    try:
        r = requests.get(screenshot_url,
                         headers={"Authorization": f"Bearer {api_key}"},
                         timeout=30)
        if r.status_code == 200:
            png = os.path.join(OUTDIR, "screenshot.png")
            with open(png, "wb") as f:
                f.write(r.content)
            print(f"  ✅ {png} ({len(r.content)} байт)")
        else:
            print(f"  HTTP {r.status_code}: {r.text[:200]}")
    except Exception as e:
        print(f"  Ошибка: {e}")
