import os, sys, shutil

if len(sys.argv) != 3:
    print("Usage: split_docs.py <src_dir> <out_dir>")
    sys.exit(1)

SRC, DST = sys.argv[1], sys.argv[2]
MAX_BYTES = 55_000

if os.path.exists(DST):
    shutil.rmtree(DST)
os.makedirs(DST)

def split_by_headings(text, max_bytes):
    lines = text.split("\n")
    chunks, current, current_size = [], [], 0
    for line in lines:
        lb = len(line.encode("utf-8")) + 1
        if line.startswith("## ") and current_size + lb > max_bytes and current:
            chunks.append("\n".join(current)); current, current_size = [line], lb
        elif current_size + lb > max_bytes and current:
            chunks.append("\n".join(current)); current, current_size = [line], lb
        else:
            current.append(line); current_size += lb
    if current:
        chunks.append("\n".join(current))
    return chunks

total, split, parts = 0, 0, 0
for root, dirs, files in os.walk(SRC):
    for fn in files:
        if not fn.endswith(".md"): continue
        sp = os.path.join(root, fn)
        rel = os.path.relpath(sp, SRC)
        dd = os.path.join(DST, os.path.dirname(rel))
        os.makedirs(dd, exist_ok=True)
        with open(sp, encoding="utf-8") as f:
            text = f.read()
        total += 1
        if len(text.encode("utf-8")) <= MAX_BYTES:
            with open(os.path.join(dd, fn), "w", encoding="utf-8") as f:
                f.write(text)
            continue
        pieces = split_by_headings(text, MAX_BYTES)
        split += 1; parts += len(pieces)
        base = fn[:-3]
        for i, p in enumerate(pieces, 1):
            hdr = f"<!-- Часть {i} из {len(pieces)} файла {rel} -->\n\n"
            with open(os.path.join(dd, f"{base}.part{i:02d}of{len(pieces):02d}.md"), "w", encoding="utf-8") as f:
                f.write(hdr + p)

print(f"  Всего: {total}, разбито: {split}, частей: {parts}, итого: {total - split + parts}")
