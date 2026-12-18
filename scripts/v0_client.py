#!/usr/bin/env python3
"""v0_client.py — клиент для v0 Platform API."""
import os
import sys
import json
import time
import requests

V0_API_KEY = os.getenv("V0_API_KEY")
BASE_URL = "https://api.v0.dev/v1"

if not V0_API_KEY:
    print("ОШИБКА: переменная V0_API_KEY не задана")
    print("Запустите: export $(grep -v '^#' .env.v0 | xargs)")
    sys.exit(1)

HEADERS = {
    "Authorization": f"Bearer {V0_API_KEY}",
    "Content-Type": "application/json"
}


def api(method, path, payload=None, timeout=300):
    url = f"{BASE_URL}{path}"
    try:
        if method == "GET":
            return requests.get(url, headers=HEADERS, timeout=timeout)
        return requests.post(url, headers=HEADERS, json=payload, timeout=timeout)
    except Exception as e:
        print(f"СЕТЕВАЯ ОШИБКА: {e}")
        return None


def cmd_ping():
    r = api("GET", "/user", timeout=15)
    if r and r.status_code == 200:
        d = r.json()
        print(f"OK: {d.get('email')} (id={d.get('id')})")
        return 0
    print(f"FAIL: HTTP {r.status_code if r else 'no response'}")
    return 1


def cmd_create(prompt, system=None):
    payload = {"message": prompt}
    if system:
        payload["system"] = system
    print(f"=== Создание чата v0 (промпт {len(prompt)} символов) ===")
    if system:
        print(f"System: {system[:100]}...")
    t0 = time.time()
    r = api("POST", "/chats", payload, timeout=300)
    elapsed = time.time() - t0
    if r is None:
        return 1
    print(f"HTTP {r.status_code}, {elapsed:.1f}s")
    if r.status_code not in (200, 201):
        print(f"ОШИБКА: {r.text[:500]}")
        return 1

    data = r.json()
    # Сохраняем полный ответ
    with open("/tmp/v0_response.json", "w") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    chat_id = data.get("id") or data.get("chat", {}).get("id")
    print(f"Chat ID: {chat_id}")
    if chat_id:
        with open("/tmp/v0_chat_id.txt", "w") as f:
            f.write(chat_id)

    print(f"Верхний уровень ответа: {list(data.keys())}")
    messages = data.get("messages") or data.get("chat", {}).get("messages") or []
    print(f"Сообщений: {len(messages)}")
    for i, m in enumerate(messages):
        role = m.get("role", "?")
        content = m.get("content", "")
        print(f"  [{i}] role={role}, длина={len(content)}")
        if role == "assistant" and content:
            with open("/tmp/v0_assistant.txt", "w") as f:
                f.write(content)
            print(f"      → сохранён в /tmp/v0_assistant.txt")
            print(f"      Первые 300: {content[:300]}")
    return 0


def cmd_create_file(prompt_path, system=None):
    if not os.path.exists(prompt_path):
        print(f"Файл не найден: {prompt_path}")
        return 1
    with open(prompt_path) as f:
        prompt = f.read().strip()
    if not prompt:
        print(f"Файл пуст: {prompt_path}")
        return 1
    print(f"=== Промпт из файла: {prompt_path} ({len(prompt)} символов) ===")
    return cmd_create(prompt, system)


def cmd_send(chat_id, message):
    print(f"=== Отправка в чат {chat_id} ===")
    r = api("POST", f"/chats/{chat_id}/messages", {"message": message}, timeout=300)
    if r is None:
        return 1
    print(f"HTTP {r.status_code}")
    if r.status_code not in (200, 201):
        print(f"ОШИБКА: {r.text[:500]}")
        return 1
    data = r.json()
    with open("/tmp/v0_response.json", "w") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Верхний уровень: {list(data.keys())}")
    print(f"Ответ (первые 500): {json.dumps(data, ensure_ascii=False)[:500]}")
    return 0



def cmd_create_project(name, description=None):
    """Создаёт проект в v0."""
    payload = {"name": name}
    if description:
        payload["description"] = description
    print(f"=== Создание проекта v0: {name!r} ===")
    r = api("POST", "/projects", payload, timeout=60)
    if r is None:
        return 1
    print(f"HTTP {r.status_code}")
    if r.status_code not in (200, 201):
        print(f"ОШИБКА: {r.text[:300]}")
        return 1
    data = r.json()
    pid = data.get("id")
    print(f"Project ID: {pid}")
    with open("/tmp/v0_project_id.txt", "w") as f:
        f.write(pid or "")
    return 0


def cmd_assign_project(project_id, chat_id):
    """Привязывает чат к проекту."""
    print(f"=== Привязка чата {chat_id} к проекту {project_id} ===")
    r = api("POST", f"/projects/{project_id}/chats/{chat_id}", timeout=60)
    if r is None:
        return 1
    print(f"HTTP {r.status_code}")
    if r.status_code not in (200, 201, 204):
        print(f"ОШИБКА: {r.text[:300]}")
        return 1
    print("OK: чат привязан к проекту")
    return 0


def cmd_get_project_by_chat(chat_id):
    """Получает проект по chat_id."""
    print(f"=== Проект для чата {chat_id} ===")
    r = api("GET", f"/chats/{chat_id}/project", timeout=15)
    if r is None:
        return 1
    print(f"HTTP {r.status_code}")
    print(f"Ответ: {r.text[:500]}")
    return 0

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Команды: ping | create 'промпт' | create-file <путь> | send <chat_id> 'сообщение'")
        sys.exit(1)
    cmd = sys.argv[1]
    if cmd == "ping":
        sys.exit(cmd_ping())
    elif cmd == "create":
        if len(sys.argv) < 3:
            print("Usage: create 'промпт' [system]")
            sys.exit(1)
        sys_prompt = sys.argv[3] if len(sys.argv) > 3 else None
        sys.exit(cmd_create(sys.argv[2], sys_prompt))
    elif cmd == "create-file":
        if len(sys.argv) < 3:
            print("Usage: create-file <путь> [system]")
            sys.exit(1)
        sys_prompt = sys.argv[3] if len(sys.argv) > 3 else None
        sys.exit(cmd_create_file(sys.argv[2], sys_prompt))
    elif cmd == "send":
        if len(sys.argv) < 4:
            print("Usage: send <chat_id> 'сообщение'")
            sys.exit(1)
        sys.exit(cmd_send(sys.argv[2], sys.argv[3]))
    elif cmd == "create-project":
        if len(sys.argv) < 3:
            print("Usage: create-project <name> [description]")
            sys.exit(1)
        desc = sys.argv[3] if len(sys.argv) > 3 else None
        sys.exit(cmd_create_project(sys.argv[2], desc))
    elif cmd == "assign-project":
        if len(sys.argv) < 4:
            print("Usage: assign-project <project_id> <chat_id>")
            sys.exit(1)
        sys.exit(cmd_assign_project(sys.argv[2], sys.argv[3]))
    elif cmd == "get-project-by-chat":
        if len(sys.argv) < 3:
            print("Usage: get-project-by-chat <chat_id>")
            sys.exit(1)
        sys.exit(cmd_get_project_by_chat(sys.argv[2]))
    else:
        print(f"Неизвестная команда: {cmd}")
        sys.exit(1)
