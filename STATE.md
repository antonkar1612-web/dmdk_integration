# STATE.md — текущее работающее состояние проекта

Единственный источник правды о настройке проекта, обновлении и восстановлении.
При любом изменении — правка этого файла и git commit.

## Правила ведения

1. Любое изменение инфраструктуры, KB, flow, скрипта — правка STATE.md и commit.
2. Раздел "Журнал изменений" — только добавлять, не удалять.
3. Раздел "Что НЕЛЬЗЯ делать" — пересматривать при каждом инциденте.
4. Файл версионируется в dmdk_integration/.git.
5. При восстановлении — сначала прочитать разделы 3-5.

## 1. Общая картина

Компоненты:

- Langflow — docker, 127.0.0.1:7860 — оркестратор RAG, KB, flows
- freellmapi — docker, 127.0.0.1:3001 — прокси к 326 LLM/embeddings
- Postgres (pgvector) — docker, langflow-postgres — метаданные Langflow
- Portainer — docker, 127.0.0.1:9000 — управление контейнерами
- mcpgen mock — /opt/projects/integration/generated — FastAPI mock (не запущен)
- SQLite KB — bind-mount langflow_data — векторные данные
- Туннель 8443 — plink с клиента — доступ к apidoc.dmdk.ru

Все сервисы слушают только 127.0.0.1. Доступ через SSH-туннели с клиента:

- Langflow: ssh -L 7860:127.0.0.1:7860 anton@109.172.92.118
- freellmapi: ssh -L 3001:127.0.0.1:3001 anton@109.172.92.118
- Portainer: ssh -L 9000:127.0.0.1:9000 anton@109.172.92.118

## 2. Knowledge Bases

- dmdk_v5 — 1523 чанка — bge-m3 — 2000/300 — основная документация ГИИС ДМДК (90 файлов) + 157 summary-чанков методов Send*/Check*/Get*
- project_v1 — 20 чанков — bge-m3 — 2000/200 — проектная документация (10 файлов: AS_IS, DECISIONS, PROJECT, METHODOLOGY, ARCHITECTURE_BASELINE, START_HERE, GLOSSARY, STACK, TO_BE, FUNCTIONAL_REQUIREMENTS)
- procedures_kb_v1 — 71 чанк — bge-m3 — 2000/200 — процедуры ТП ГИИС (21 статья: контракты, ошибки, вопросы, справочники)
- architecture_v1 — 44 чанка — bge-m3 — 2000/300 — архитектура AR-v1 + summary-чанки
- dmdk_new — 375 чанков — qwen3-embedding-4b — 1000/200 — старая неполная, fallback
- dmdk, dmdk_v3, dmdk_v4 — мусор, можно удалить

Flows:

- dmdk_rag_v5 (47679fe8-966c-4500-a14a-861771be1b75) — основной RAG по документации, KB=dmdk_v5, top_k=9
- architecture_rag (efa1ca4d-d1a0-45dd-aa0b-286d8f0e8141) — RAG по архитектуре, KB=architecture_v1, top_k=7
- project_rag (3954a60d-bd47-4452-82c1-233b0c5c6262) — RAG по проектной документации, KB=project_v1, top_k=7
- procedures_rag (368df445-7323-44d6-be63-4c2a35f5762f) — RAG по процедурам ТП ГИИС, KB=procedures_kb_v1, top_k=7
- dmdk_rag (023dda3f-e97f-43d7-b42c-baf03eaf2e79) — pgvector-ingest, не RAG
- Vector Store RAG, Vector Store RAG (1), Document Q&A, Knowledge — шаблоны, не используются

Модели:

- Chat/Agent: qwen/qwen3.6-27b:free (через xKiro; NeuralDeep и OVH отключены — лимиты/недоступны)
- Embeddings: bge-m3 через Cloudflare (ключ id=11, модель @cf/baai/bge-m3)
- Провайдеры (активные): xKiro (id=13, qwen/qwen3.6-27b:free), routerai.ru (id=14), Cloudflare (id=11, bge-m3), aihorde (id=1), aisense (id=2), halx (id=3), keenable (id=4), kilo (id=5), parallel (id=7)
- Отключены/недоступны: NeuralDeep (id=9, таймаут), OVH (id=6, лимит)
- Summary-чанки: 157 маленьких чанков `__summary_<method>__.md` для каждого Send*/Check*/Get* — критично для качества RAG (без них retrieval не поднимает описания методов)

## 3. Расположение данных

Langflow:

- /root/server-services/langflow/docker-compose.yml
- /root/server-services/langflow/docker-compose.yml.bak.<ts>
- /root/server-services/langflow/langflow_data/ — BIND-MOUNT в /app/data
- внутри: .langflow/knowledge_bases/sqlite/<owner>/<kb>/1/vectors.sqlite3

Проект dmdk_integration:

- STATE.md — этот файл
- .git/ — версионирование
- scripts/ — update_docs.sh, change_report.py, split_docs.py, upload_changed.py, convert_parametric.py, gen_summaries.py, notify.py, sync_project_rag.py
- architecture/ — AR-v1 + git-теги
- knowledge/raw/ — HTML (01.12 и 09.12)
- knowledge/docs/ — MD (66 файлов)
- knowledge/docs_split/ — разбитые (90 файлов, до 55 KB)
- knowledge/baseline/metadata.json — хэши + размеры
- knowledge/baseline/docs_20261209/ — эталон (не в git)
- knowledge/logs/ — логи pipeline
- .venv/ — crewai + bs4 + markdownify

Бэкапы:

- /root/backups/dmdk_new_<ts>.sqlite3
- /root/backups/langflow_kb/kb_<ts>.tar.gz — cron ежечасно, ротация 7
- /root/backups/flow_vsrag_*.json

Cron на сервере:

0 * * * * /root/backup_langflow_kb.sh >> /var/log/backup_langflow_kb.log 2>&1

## 3.5. Проектная документация

Все проектные документы в docs/project/:

- START_HERE.md — точка входа для нового чата
- METHODOLOGY.md — как работаем
- PROJECT.md — обзор и текущий фокус
- DECISIONS.md — журнал архитектурных решений
- AS_IS.md, TO_BE.md — анализ и целевое состояние
- STACK.md — стек
- FUNCTIONAL_REQUIREMENTS.md + iterations/ — ФТ по версиям
- review/queue/ — очередь задач для асинхронной работы

Правило: чат временный, файлы git постоянные. Всё важное
фиксируется в файлах сразу.

## 4. Как обновлять документацию ГИИС ДМДК

### 4.1. На клиенте — поднять туннель

apidoc.dmdk.ru доступен только с клиента. Без туннеля порт 8443 на сервере не работает.

Windows (cmd), от anton:

"C:\Program Files\PuTTY\plink.exe" -R 8443:apidoc.dmdk.ru:443 -batch -pw <пароль> anton@109.172.92.118

Окно не закрывать. Проверка с сервера:

curl -k -sS -m 5 -o /dev/null -w "HTTP: %{http_code}\n" -H "Host: apidoc.dmdk.ru" https://127.0.0.1:8443/

Ожидается HTTP 200. Если 000 — туннель не работает.

### 4.2. На сервере — запустить pipeline

cd /root/server-services/services/dmdk_integration
./scripts/update_docs.sh --dry-run
посмотреть change_report_<ts>.json
./scripts/update_docs.sh --upload

Что делает update_docs.sh:

1. Проверяет туннель (при недоступности — выход с кодом 2)
2. wget с --header="Host: apidoc.dmdk.ru" в raw_new_<ts>/
3. convert_parametric.py в docs_new_<ts>/
4. split_docs.py в docs_split_<ts>/ (файлы больше 55 KB режутся)
5. change_report.py — сравнение с baseline:
   - удалённые, новые, изменённые файлы
   - какие методы Send/Check/Get появились или исчезли
   - какие заголовки разделов изменились
   - impact: что проверить в коде
6. При --upload: upload_changed.py загружает только изменённое (паузы 8 сек, retry при 429), обновляет baseline

После --upload:

- Проверить chunks: GET /api/v1/knowledge_bases/dmdk_v5
- Прогнать 2-3 вопроса через dmdk_rag_v5
- Если в change_report появились изменённые методы Send*/Check*/Get* — перегенерировать их summary-чанки: python3 scripts/gen_summaries.py
- git add -A и git commit -m "docs: обновление <дата>"
- Обновить "Журнал изменений" в этом файле

## 5. Что НЕЛЬЗЯ делать

### 5.1. Данные и контейнеры

НЕЛЬЗЯ: docker compose down без бэкапа. Правильно: docker compose stop langflow.
НЕЛЬЗЯ: docker rm langflow или down -v. Правильно: бэкап docker cp langflow:/app/data/. /root/backups/data_<ts>/
НЕЛЬЗЯ: монтировать /app/data в другой контейнер или хост. Это ломает SQLite KB.
НЕЛЬЗЯ: удалять langflow_data/. Это единственная копия KB.
НЕЛЬЗЯ: docker image prune -a. Правильно: только -f (dangling).
НЕЛЬЗЯ: удалять baseline/docs_20261209/. Это эталон для change detection.

### 5.2. KB и эмбеддинги

НЕЛЬЗЯ: qwen3-embedding-4b для новых KB. Не поддерживается freellmapi, даёт 502. Правильно: bge-m3.
НЕЛЬЗЯ: файл больше 105 KB одним ingest. Лимит bge-m3: 147k символов при потолке 105k. Правильно: split_docs.py (до 55 KB).
НЕЛЬЗЯ: 90 файлов подряд без пауз. Будет 429 "Provider keys are cooling down". Правильно: по одному, пауза 8+ сек.
НЕЛЬЗЯ: chunk_size через query string или JSON. Langflow игнорирует. Правильно: только form-data в /ingest.
НЕЛЬЗЯ: PATCH flow по UUID KB. API ждёт dir_name. Правильно: dir_name в URL.
НЕЛЬЗЯ: parser.pattern = "Text: {text}". В SQLite-бэкенде колонка content. Правильно: "Text: {content}".

### 5.3. Туннель и обновление

НЕЛЬЗЯ: качать https://127.0.0.1:8443/ без Host. Правильно: wget --header="Host: apidoc.dmdk.ru".
НЕЛЬЗЯ: wget --mirror без --no-host-directories. Структура уйдёт в 127.0.0.1:8443/ вместо Описание СИ v3/.
НЕЛЬЗЯ: полагаться на apidoc.dmdk.ru напрямую с сервера. Только через клиентский туннель.
НЕЛЬЗЯ: --upload при сломанном туннеле. Скрипт сам выйдет с кодом 2.
НЕЛЬЗЯ: игнорировать change_report перед --upload. Сначала глазами посмотреть.

### 5.4. Git

НЕЛЬЗЯ: коммитить docs_split/, raw/, baseline/docs_*/. Они в .gitignore.
НЕЛЬЗЯ: коммитить .env. Он в .gitignore.
НЕЛЬЗЯ: git add с несуществующим путём. Git отменит весь add. Проверять git status перед коммитом.
НЕЛЬЗЯ: вложенный .git в подкаталоге. Один репо в dmdk_integration/.

## 6. Восстановление

### 6.1. Langflow не стартует или потерял KB

docker inspect langflow --format '{{range .Mounts}}{{.Source}} -> {{.Destination}}{{"\n"}}{{end}}'
docker exec langflow ls /app/data/.langflow/knowledge_bases/sqlite/
LATEST=$(ls -1t /root/backups/langflow_kb/kb_*.tar.gz | head -1)
mkdir -p /root/server-services/langflow/langflow_data/.langflow/knowledge_bases
tar -xzf "$LATEST" -C /root/server-services/langflow/langflow_data/.langflow/knowledge_bases/
chown -R 1000:0 /root/server-services/langflow/langflow_data
cd /root/server-services/langflow && docker compose restart langflow

### 6.2. Потерян flow

Восстановить из /root/backups/flow_vsrag_*.json через POST /api/v1/flows/ (удалить id перед POST).

### 6.3. Потеряна KB dmdk_v5

Пересоздать из knowledge/docs_split/ через upload_changed.py.

### 6.4. Потерян туннель

Клиент: перезапустить plink -R 8443:...
Сервер: ss -tlnp | grep 8443 — должен быть sshd.

### 6.5. Полное восстановление с нуля

1. git checkout . в dmdk_integration/
2. Восстановить langflow_data/ из kb_*.tar.gz
3. docker compose up -d langflow
4. Проверить GET /api/v1/knowledge_bases/ и /api/v1/flows/?get_all=true
5. Тест: 3 вопроса dmdk_rag_v5 + 3 architecture_rag

## 7. Известные ограничения

- 1 vCPU, 961 MB RAM — только freellmapi, без локальных моделей
- Swap 1.8 из 2 GB занят — не запускать параллельные тяжёлые задачи
- Диск 14 GB, свободно около 1.6 GB — чистить raw_new_* и docs_new_* после обновления
- RAG-ответ 30-70 сек — можно ускорить моделью qwen3.5-9b
- freellmapi — personal experimentation, для продакшена пересмотреть провайдеров

## 8. Журнал изменений

Формат: YYYY-MM-DD | что | кто | commit

- 2026-12-09 | Первичная фиксация: RAG dmdk_v5 (1365 чанков), architecture_v1, dmdk_rag_v5, architecture_rag, pipeline update_docs.sh, STATE.md | Anton + AI | bd62d66
- 2026-12-09 | Ускорение RAG: qwen3.5-9b откачен (не поддерживает tool calling), top_k 10->9 (dmdk_v5) / 7 (architecture_v1). Добавлено 157 summary-чанков для методов Send*/Check*/Get* — retrieval теперь поднимает описания методов (было 0-1/5, стало 5/5). Чистка KB (dmdk, dmdk_v3, dmdk_v4, dmdk_new удалены). | Anton + AI | df274d0+
- 2026-12-09 | Создана проектная документация docs/project/ + методология работы через файлы git. Начало фазы проектирования (As-Is → To-Be → Стек → UI → ФТ). | Anton + AI | 46007e3+
