import os, sys, hashlib, re, json

if len(sys.argv) < 4:
    print("Usage: change_report.py <old_dir> <new_dir> <ts>")
    sys.exit(1)

OLD, NEW, TS = sys.argv[1], sys.argv[2], sys.argv[3]

def list_md(base):
    out = {}
    for root, dirs, files in os.walk(base):
        for f in files:
            if f.endswith(".md"):
                fp = os.path.join(root, f)
                rel = os.path.relpath(fp, base)
                with open(fp, "rb") as fp2:
                    data = fp2.read()
                out[rel] = {"sha": hashlib.sha256(data).hexdigest(), "size": len(data)}
    return out

def extract_methods(text):
    """Найти упоминания методов Send*/Check*/Get* с заглавной буквы."""
    return set(re.findall(r'\b(Send|Check|Get)[A-Z][A-Za-z]+', text))

old, new = list_md(OLD), list_md(NEW)
only_old = sorted(set(old) - set(new))
only_new = sorted(set(new) - set(old))
changed = sorted(f for f in old if f in new and old[f]["sha"] != new[f]["sha"])

print(f"  OLD: {len(old)} файлов  NEW: {len(new)} файлов")
print(f"  Удалены: {len(only_old)}  Новые: {len(only_new)}  Изменены: {len(changed)}")

# Impact report
report = {"ts": TS, "removed": only_old, "added": only_new, "changed": []}

# Методы, появившиеся/исчезнувшие в изменённых файлах
affected_methods = {"removed": set(), "added": set()}

for rel in changed:
    with open(os.path.join(OLD, rel), encoding="utf-8", errors="ignore") as f:
        old_text = f.read()
    with open(os.path.join(NEW, rel), encoding="utf-8", errors="ignore") as f:
        new_text = f.read()

    old_methods = extract_methods(old_text)
    new_methods = extract_methods(new_text)
    removed = old_methods - new_methods
    added = new_methods - old_methods

    # Заголовки
    old_h = re.findall(r'^(#{1,3}) (.+)$', old_text, re.M)
    new_h = re.findall(r'^(#{1,3}) (.+)$', new_text, re.M)
    removed_h = [h[1] for h in old_h if h[1] not in [x[1] for x in new_h]]
    added_h = [h[1] for h in new_h if h[1] not in [x[1] for x in old_h]]

    item = {
        "file": rel,
        "size_old": old[rel]["size"],
        "size_new": new[rel]["size"],
        "methods_removed": sorted(removed),
        "methods_added": sorted(added),
        "headings_removed": removed_h,
        "headings_added": added_h,
    }
    report["changed"].append(item)
    affected_methods["removed"] |= removed
    affected_methods["added"] |= added

# Вывод
if changed:
    print("\n  === ИЗМЕНЁННЫЕ ФАЙЛЫ ===")
    for item in report["changed"]:
        print(f"\n  * {item['file']}")
        print(f"    размер: {item['size_old']} -> {item['size_new']} байт")
        if item["methods_removed"]:
            print(f"    ⚠️  УДАЛЕНЫ методы: {', '.join(item['methods_removed'])}")
        if item["methods_added"]:
            print(f"    ✅ ДОБАВЛЕНЫ методы: {', '.join(item['methods_added'])}")
        if item["headings_removed"]:
            print(f"    ⚠️  Удалены разделы: {item['headings_removed']}")
        if item["headings_added"]:
            print(f"    ✅ Новые разделы: {item['headings_added']}")

if only_old:
    print("\n  === УДАЛЁННЫЕ ФАЙЛЫ ===")
    for f in only_old: print(f"    - {f}")
if only_new:
    print("\n  === НОВЫЕ ФАЙЛЫ ===")
    for f in only_new: print(f"    + {f}")

# Что править в коде
print("\n  === IMPACT: что проверить в коде ===")
if affected_methods["removed"]:
    print(f"  ⚠️  Методы, которых больше нет в документации:")
    for m in sorted(affected_methods["removed"]):
        print(f"     - {m}  →  проверить в src/ на использование, возможно устарел")
if affected_methods["added"]:
    print(f"  ✅ Новые методы, которых не было:")
    for m in sorted(affected_methods["added"]):
        print(f"     + {m}  →  добавить поддержку в клиент")

if not changed and not only_old and not only_new:
    print("  ✅ Изменений нет — KB актуальна")

# Сохраняем отчёт
out = f"/root/server-services/services/dmdk_integration/knowledge/change_report_{TS}.json"
with open(out, "w") as f:
    json.dump(report, f, indent=2, ensure_ascii=False)
print(f"\n  Отчёт: {out}")
