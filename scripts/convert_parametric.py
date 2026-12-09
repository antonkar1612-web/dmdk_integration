import os, sys, glob
from bs4 import BeautifulSoup
from markdownify import markdownify as md

if len(sys.argv) != 3:
    print("Usage: convert_parametric.py <raw_dir> <out_dir>")
    sys.exit(1)

RAW_DIR, OUT_DIR = sys.argv[1], sys.argv[2]
os.makedirs(OUT_DIR, exist_ok=True)
html_files = glob.glob(os.path.join(RAW_DIR, "**/*.html"), recursive=True)
print(f"Найдено HTML: {len(html_files)}")

converted, errors = 0, 0
for fp in html_files:
    rel = os.path.relpath(fp, RAW_DIR)
    out_rel = rel[:-10] + ".md" if rel.endswith("index.html") else rel + ".md"
    out_path = os.path.join(OUT_DIR, out_rel)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    try:
        with open(fp, encoding="utf-8") as f:
            soup = BeautifulSoup(f.read(), "html.parser")
        content = soup.find("article", class_="md-content__inner") or soup.find("main") or soup.body
        if content:
            for t in content.find_all(["script","style","nav","footer","header"]):
                t.decompose()
            with open(out_path, "w", encoding="utf-8") as f:
                f.write(md(str(content), heading_style="ATX"))
            converted += 1
    except Exception as e:
        print(f"  ERROR {fp}: {e}")
        errors += 1
print(f"OK: {converted}, errors: {errors}")
