import os
import glob
from bs4 import BeautifulSoup
from markdownify import markdownify as md

RAW_DIR = "/root/server-services/services/dmdk_integration/knowledge/raw"
OUT_DIR = "/root/server-services/services/dmdk_integration/knowledge/docs"

os.makedirs(OUT_DIR, exist_ok=True)
html_files = glob.glob(os.path.join(RAW_DIR, "**/*.html"), recursive=True)
print(f"Найдено HTML файлов: {len(html_files)}")

for file_path in html_files:
    rel_path = os.path.relpath(file_path, RAW_DIR)
    if rel_path.endswith("index.html"):
        out_rel = rel_path[:-10] + ".md"
    else:
        out_rel = rel_path + ".md"
    
    out_path = os.path.join(OUT_DIR, out_rel)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    with open(file_path, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")

    # MkDocs хранит основной контент в article.md-content__inner
    content = soup.find("article", class_="md-content__inner")
    if not content:
        content = soup.find("main")
    if not content:
        content = soup.body

    if content:
        # Удаляем мусор
        for tag in content.find_all(["script", "style", "nav", "footer", "header"]):
            tag.decompose()
        
        md_text = md(str(content), heading_style="ATX")
        
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(md_text)

print(f"Готово! Файлы сохранены в {OUT_DIR}")
