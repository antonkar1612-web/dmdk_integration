#!/usr/bin/env bash
# update_docs.sh — полный цикл обновления документации ГИИС ДМДК
#
# Использование:
#   ./update_docs.sh                     # скачать + конвертировать + split + diff
#   ./update_docs.sh --dry-run           # только diff, без скачивания
#   ./update_docs.sh --notify            # + уведомление (лог + Telegram если настроен)
#   ./update_docs.sh --upload            # + загрузить изменённое в KB dmdk_v5
#   ./update_docs.sh --upload --notify   # полный цикл с уведомлением
#
set -uo pipefail

SVC="/root/server-services/services/dmdk_integration"
KNOW="$SVC/knowledge"
KB="dmdk_v5"
LANGFLOW_KEY="${LANGFLOW_API_KEY:-sk-DPX3t_ddBN2ggDfIz4VRc5IP2qsPdcHwCNrI5A_vSmw}"
BASE="http://127.0.0.1:7860"
TS=$(date +%Y%m%d_%H%M%S)
LOG="$KNOW/logs/update_${TS}.log"
NOTIFY_LOG="$KNOW/logs/notify.log"
mkdir -p "$KNOW/logs"

exec > >(tee "$LOG") 2>&1

UPLOAD=0
DRY_RUN=0
NOTIFY=0
for arg in "$@"; do
    case "$arg" in
        --upload)  UPLOAD=1 ;;
        --dry-run) DRY_RUN=1 ;;
        --notify)  NOTIFY=1 ;;
        *) echo "Unknown arg: $arg"; exit 1 ;;
    esac
done

echo "=== update_docs.sh  $(date) ==="
echo "TS=$TS, UPLOAD=$UPLOAD, DRY_RUN=$DRY_RUN, NOTIFY=$NOTIFY"
echo "Лог: $LOG"

CHANGE_JSON="$KNOW/change_report_${TS}.json"

if [ "$DRY_RUN" -eq 0 ]; then
    echo ""
    echo "=== 1. Проверка туннеля 8443 ==="
    HTTP=$(curl -k -sS -m 5 -o /dev/null -w "%{http_code}" -H "Host: apidoc.dmdk.ru" "https://127.0.0.1:8443/" 2>/dev/null || echo "000")
    if [ "$HTTP" != "200" ]; then
        echo "  ❌ Туннель не работает (HTTP $HTTP)"
        echo "  Поднимите на клиенте: plink -R 8443:apidoc.dmdk.ru:443 ..."
        if [ "$NOTIFY" -eq 1 ]; then
            python3 "$SVC/scripts/notify.py" --status error \
                --summary "Документация ГИИС: туннель 8443 недоступен, обновление не запущено" \
                --log-file "$NOTIFY_LOG"
        fi
        exit 2
    fi
    echo "  ✅ Туннель работает"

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

    echo ""
    echo "=== 3. Convert → docs_new_${TS} ==="
    "$SVC/.venv/bin/python" "$SVC/scripts/convert_parametric.py" \
        "$KNOW/raw_new_${TS}" "$KNOW/docs_new_${TS}"
    echo "  MD: $(find "$KNOW/docs_new_${TS}" -name '*.md' | wc -l)"

    echo ""
    echo "=== 4. Split → docs_split_${TS} ==="
    python3 "$SVC/scripts/split_docs.py" "$KNOW/docs_new_${TS}" "$KNOW/docs_split_${TS}"
fi

echo ""
echo "=== 5. Change report vs baseline ==="
BASELINE="$KNOW/baseline/docs_20261209"
if [ -d "$KNOW/docs_split_${TS}" ]; then
    python3 "$SVC/scripts/change_report.py" "$BASELINE" "$KNOW/docs_split_${TS}" "$TS"
else
    echo "  (нет docs_split, изменение не считаем)"
fi

# --- Notify ---
if [ "$NOTIFY" -eq 1 ]; then
    N_CHANGED=0; N_ADDED=0; N_REMOVED=0
    if [ -f "$CHANGE_JSON" ]; then
        read N_CHANGED N_ADDED N_REMOVED < <(python3 - "$CHANGE_JSON" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
print(len(d.get("changed", [])), len(d.get("added", [])), len(d.get("removed", [])))
PY
)
    fi
    if [ "$N_CHANGED" -eq 0 ] && [ "$N_ADDED" -eq 0 ] && [ "$N_REMOVED" -eq 0 ]; then
        python3 "$SVC/scripts/notify.py" --status info \
            --summary "Документация ГИИС: изменений нет. Апдейт не требуется." \
            --log-file "$NOTIFY_LOG"
    else
        python3 "$SVC/scripts/notify.py" --status warning \
            --summary "Документация ГИИС: обновление. Изменено: $N_CHANGED, добавлено: $N_ADDED, удалено: $N_REMOVED. Проверьте change_report_${TS}.json." \
            --log-file "$NOTIFY_LOG"
    fi
fi

# --- Upload ---
if [ "$UPLOAD" -eq 1 ] && [ -d "$KNOW/docs_split_${TS}" ]; then
    echo ""
    echo "=== 6. Upload изменённых файлов в $KB ==="
    python3 "$SVC/scripts/upload_changed.py" \
        "$KNOW/docs_split_${TS}" "$KB" "$LANGFLOW_KEY" "$BASE" "$CHANGE_JSON"

    echo ""
    echo "=== 7. Обновляем baseline ==="
    BASELINE_NEW="$KNOW/baseline/docs_$(date +%Y%m%d)"
    if [ ! -d "$BASELINE_NEW" ]; then
        cp -a "$KNOW/docs_split_${TS}" "$BASELINE_NEW"
        echo "  Новый baseline: $BASELINE_NEW"
    fi

    echo ""
    echo "=== 8. Перегенерация summary-чанков (если были изменения методов) ==="
    echo "  Если change_report показал изменённые методы Send*/Check*/Get*,"
    echo "  запустите вручную: python3 $SVC/scripts/gen_summaries.py"

    if [ "$NOTIFY" -eq 1 ]; then
        python3 "$SVC/scripts/notify.py" --status info \
            --summary "Документация ГИИС: загружено в KB $KB (изменено $N_CHANGED, добавлено $N_ADDED). Не забудьте про summary-чанки, если изменились методы." \
            --log-file "$NOTIFY_LOG"
    fi
fi

echo ""
echo "=== ГОТОВО ==="
echo "Лог: $LOG"
if [ "$NOTIFY" -eq 1 ]; then
    echo "Уведомления: $NOTIFY_LOG"
fi
