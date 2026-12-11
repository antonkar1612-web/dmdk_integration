# Ссылки на v0-проекты

## Экран 01: Очередь запросов — V2 (ОСНОВНОЙ, гибридный промпт)
- **Chat ID:** g1efSszLlzE
- **Web URL:** https://v0.app/karzoseller-3250/chat/g1efSszLlzE
- **Web URL (короткая):** https://v0.app/chat/g1efSszLlzE
- **Demo:** https://demo-kzmq8vz39z1zz2q2r982.vusercontent.net?__v0_token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..pUuOEHFjoQ_DB0qY.-wvwex8o6B7sbnop74sHTnsCA76mXftsbBFuuRQZyLcdkpjW6Pv5Qa2HnPR5oTXQ5eVRPN98cdkCUb57OAfwzZm5F1-r6WWny8ykCZ2-HSvpedO6piFirjY6m2_lPMsxnsrtCEXbbBaO98Aym9TBnhiOS9foK6X_Wu0P8HTXcSFuXJH2HiyZnj3Sv7sot-UKLrh0OYLwg_lzH0H1f-CnyoL0lPGEj8tY3i4EBv4wBh8hrQDnaNUOFFQW190medMdsR--5z6D0LWqfmxBngNRvPcF83o5No2eTS3IhGNfVA-y4In_r8vDHlG6-AMh0HRhZcUd.jsmPEIbk0YO2_EJEYGugug
- **Screenshot:** https://api.v0.dev/v1/chats/g1efSszLlzE/versions/b_uZ2imz71S1r/screenshot
- **Создан:** 2026-12-10 23:45
- **Промпт:** design/prompts/01_queue_v2.txt (гибрид: минимум + импровизация)
- **Код:** design/export/v0_01_queue_v2/ (16 файлов)
- **Что v0 добавил:** сводка по статусам, карточка запроса, массовые
  действия, toast-уведомления, расширенные колонки (messageId, попытки),
  работающий переключатель ролей, действия «Повторить»/«Ручной разбор»

## Экран 01: Очередь запросов — ЭТАЛОН (первый чат, HTML-артефакт)
- **Chat ID:** cChjIUlwsl7
- **Web URL:** https://v0.app/chat/cChjIUlwsl7
- **Код через API:** недоступен (HTML-артефакт, не React-проект)
- **Важность:** именно этот вариант вдохновил гибридный промпт v2

## Экран 01: Очередь запросов — СТРОГИЙ (детальный промпт)
- **Chat ID:** eQ9IG65xawi
- **Web URL:** https://v0.app/chat/eQ9IG65xawi
- **Код:** design/export/v0_01_queue/ (10 файлов)
- **Промпт:** design/prompts/01_queue_prompt.txt (строгий)
- **Проблема:** v0 не импровизировал, только минимум

## Методика промптинга (урок)

| Тип промпта | Результат |
|---|---|
| Строгий (только список) | v0 не добавляет ничего сверх — бедно |
| Свободный (без деталей) | v0 импровизирует непредсказуемо |
| **Гибрид (минимум + «дополни по усмотрению»)** | **лучший результат** — v0 делает базу + полезные добавления |

Для следующих экранов используем **гибрид**.
