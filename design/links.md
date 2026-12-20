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

## Экран 01: Очередь запросов — НОВЫЙ (в проекте dmdk-ui, 21.12)
- **Chat ID:** m3ph4z7Mp6x
- **Web URL:** https://v0.app/chat/m3ph4z7Mp6x
- **Проект (UI v0):** dmdk-ui (отображается в Projects → dmdk-ui)
- **Что v0 добавил:** сводка по статусам, массовые действия (повтор/ручной
  разбор/CSV), карточка запроса с вкладками (Сведения/История/XML),
  уведомления, роли (Руководитель — только просмотр, Админ — +отмена),
  защита от повторов (только FAILED/MANUAL_REVIEW/DUPLICATE)
- **Статус:** активен, в проекте dmdk-ui

## Экран 02: Карточка запроса — НОВЫЙ (в проекте dmdk-ui, 21.12)
- **Chat ID:** OeUs6SOGbG3
- **Web URL:** https://v0.app/chat/OeUs6SOGbG3
- **Demo:** https://demo-kzmgyxmlx61glchvgymd.vusercontent.net?__v0_token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..Tmi17yOE0LR3Xwoz.tOq3gNqEP6pZFd974Gzh2vqL0OeeuSD6OomCHOoqSPou9vW0c0jVMqWtjKqpr9zTJ2u3ZgBIM3XLsahJFoNXCFf62Bc8h5SuzS8V9TmR3HwgRAQ9Prmj5lt8Jhkf_nk4hydvHqDIiOwdQvBFwSOW9ExEOGgqGMS5s6M2K4zIqbWCyRc-9g-2g343ipFXvLXZ0M37Ehs16RxclghVtY6pNc2Iv06RiGbAHrySU6VfXbftNAB0sy14Tc-L1lt1Dv1wmwI2SqdV4g_coWmTz-Cuppyqw8IEerS9zVg1xp-U-0zZGg0OaESAEBuTrj97yyd1b4Fp.SUTb0ryQTCfzOH-FWTiIfQ&__v0_vercel_project_id=prj_UM6pH0lVxxQcjz8MK9jCE9hx6stT
- **Код:** design/export/v0_02_request_card/ (13 файлов)
- **Проект (UI v0):** dmdk-ui
- **Статус:** активен, в проекте dmdk-ui

## Экран 01: СТАРЫЙ (архивирован 21.12)
- **Chat ID:** g1efSszLlzE
- **Статус:** в архиве, не используется
- **Примечание:** чат был привязан через API v1 (projectId deprecated),
  в UI v0 отображался в Drafts. Заменён на m3ph4z7Mp6x.
