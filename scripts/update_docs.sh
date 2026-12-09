#!/usr/bin/env bash
# update_docs.sh — полный цикл обновления документации ГИИС ДМДК
#
# Использование:
#   ./update_docs.sh              # скачать + конвертировать + split + diff (без загрузки)
#   ./update_docs.sh --upload     # + загрузить в KB dmdk_v5 (только изменённые файлы)
#   ./update_docs.sh --dry-run    # только diff, без скачивания
#
set -uo pipefail

SVC="/root/server-services/services/dmdk_integration"
KNOW="$SVC/knowledge"
KB="dmdk_v5"
LANGFLOW_KEY="${LANGFLOW_API_KEY:-sk-DPX3t_ddBN2ggDfIz4VRc5IP2qsPdcHwCNrI5A_vSmw}"
BASE="http://127.0.0.1:7860"
TS=$(date +%Y%m%d_%H%M%S)
LOG="$KNOW/logs/update_${TS}.log"
mkdir -p "$KNOW/logs"

exec > >(tee "$LOG") 2>&1

UPLOAD=0
DRY_RUN=0
for arg in "$@"; do
    case "$arg" in
        --upload) UPLOAD=1 ;;
        --dry-run) DRY_RUN=1 ;;
        *) echo "Unknown arg: $arg"; exit 1 ;;
    esac
done

echo "=== update_docs.sh  $(date) ==="
echo "TS=$TS"
echo "UPLOAD=$UPLOAD, DRY_RUN=$DRY_RUN"
echo "Лог: $LOG"

if [ "$DRY_RUN" -eq 0 ]; then
    # --- Проверка туннеля ---
    echo ""
    echo "=== 1. Проверка туннеля 8443 ==="
    HTTP=$(curl -k -sS -m 5 -o /dev/null -w "%{http_code}" -H "Host: apidoc.dmdk.ru" "https://127.0.0.1:8443/" 2>/dev/null || echo "000")
    if [ "$HTTP" != "200" ]; then
        echo "  ❌ Туннель не работает (HTTP $HTTP)"
        echo "  Поднимите на клиенте: plink -R 8443:apidoc.dmdk.ru:443 ..."
        exit 2
    fi
    echo "  ✅ Туннель работает"

    # --- Wget ---
    echo ""
    echo "=== 2. Wget → raw_new_${TS} ==="
    mkdir -p "$KNOW/raw_new_${TS}"
    wget --mirror --convert-links --adjust-extension --page-requisites \
         --no-parent --no-check-certificate --no-verbose --show-progress \
         --header="Host: apidoc.dmdk.ru" --no-host-directories \
         --directory-prefix="$KNOW/raw_new_${TS}" \
         -e robots=off --wait=0.3 \
         "https://127.0.0.1:8443/" 2>&1 | tail -5
    HTML_COUNT=$(find "$KNOW/raw_new_${TS}" -name '*.html' | wc -l)
    echo "  Скачано HTML: $HTML_COUNT"
    if [ "$HTML_COUNT" -lt 50 ]; then
        echo "  ⚠️  Мало файлов (ожидалось ~66), возможно редирект или не тот сайт"
    fi

    # --- Конвертация ---
    echo ""
    echo "=== 3. Convert → docs_new_${TS} ==="
    "$SVC/.venv/bin/python" "$SVC/scripts/convert_parametric.py" \
        "$KNOW/raw_new_${TS}" "$KNOW/docs_new_${TS}"
    echo "  MD: $(find "$KNOW/docs_new_${TS}" -name '*.md' | wc -l)"

    # --- Split больших файлов ---
    echo ""
    echo "=== 4. Split → docs_split_${TS} ==="
    python3 "$SVC/scripts/split_docs.py" "$KNOW/docs_new_${TS}" "$KNOW/docs_split_${TS}"
fi

# --- Change report ---
echo ""
echo "=== 5. Change report vs baseline ==="
BASELINE="$KNOW/baseline/docs_20261209"
if [ -d "$KNOW/docs_split_${TS}" ]; then
    python3 "$SVC/scripts/change_report.py" "$BASELINE" "$KNOW/docs_split_${TS}" "$TS"
else
    echo "  (нет docs_split, изменение не считаем)"
fi

# --- Upload ---
if [ "$UPLOAD" -eq 1 ] && [ -d "$KNOW/docs_split_${TS}" ]; then
    echo ""
    echo "=== 6. Upload изменённых файлов в $KB ==="
    python3 "$SVC/scripts/upload_changed.py" \
        "$KNOW/docs_split_${TS}" "$KB" "$LANGFLOW_KEY" "$BASE" "$KNOW/changed_${TS}.json"

    # Обновляем baseline
    echo ""
    echo "=== 7. Обновляем baseline ==="
    BASELINE_NEW="$KNOW/baseline/docs_$(date +%Y%m%d)"
    if [ ! -d "$BASELINE_NEW" ]; then
        cp -a "$KNOW/docs_split_${TS}" "$BASELINE_NEW"
        echo "  Новый baseline: $BASELINE_NEW"
    fi
fi

echo ""
echo "=== ГОТОВО ==="
echo "Лог: $LOG"
