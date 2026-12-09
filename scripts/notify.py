#!/usr/bin/env python3
"""notify.py — уведомления для pipeline update_docs.sh.

Использование:
    notify.py --status <info|warning|error> --summary "текст"
              [--log-file /var/log/dmdk_notify.log]

Всегда пишет в лог. Если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID
(через env или .env в dmdk_integration/) — отправляет в Telegram.
"""
import os
import sys
import requests
from datetime import datetime
from pathlib import Path


def load_dotenv(path):
    """Простой парсер .env: KEY=VALUE, без кавычек и подстановок."""
    if not os.path.exists(path):
        return
    with open(path) as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() not in os.environ:
                os.environ[k.strip()] = v.strip().strip('"').strip("'")


def parse_args(argv):
    opts = {"status": "info", "summary": "", "log_file": "/var/log/dmdk_notify.log"}
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--status" and i + 1 < len(argv):
            opts["status"] = argv[i + 1]; i += 2
        elif a == "--summary" and i + 1 < len(argv):
            opts["summary"] = argv[i + 1]; i += 2
        elif a == "--log-file" and i + 1 < len(argv):
            opts["log_file"] = argv[i + 1]; i += 2
        else:
            if not opts["summary"]:
                opts["summary"] = " ".join(argv[i:])
            break
    return opts


def write_log(log_file, status, summary):
    try:
        Path(log_file).parent.mkdir(parents=True, exist_ok=True)
        ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        with open(log_file, "a") as f:
            f.write(f"[{ts}] [{status}] {summary}\n")
        return True, ""
    except Exception as e:
        return False, str(e)[:200]


def send_telegram(text):
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID")
    if not token or not chat_id:
        return False, "no TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID"
    try:
        r = requests.post(
            f"https://api.telegram.org/bot{token}/sendMessage",
            json={"chat_id": chat_id, "text": text, "parse_mode": "Markdown"},
            timeout=10,
        )
        if r.status_code == 200:
            return True, ""
        return False, f"HTTP {r.status_code}: {r.text[:150]}"
    except Exception as e:
        return False, str(e)[:200]


def main():
    here = Path(__file__).resolve().parent.parent
    load_dotenv(here / ".env")
    opts = parse_args(sys.argv[1:])
    if not opts["summary"]:
        print("no summary, nothing to notify", file=sys.stderr)
        return 1

    emoji = {"info": "ℹ️", "warning": "⚠️", "error": "❌"}.get(opts["status"], "")
    text = f"{emoji} *[{opts['status']}]* {opts['summary']}"

    log_ok, log_err = write_log(opts["log_file"], opts["status"], opts["summary"])
    tg_ok, tg_err = send_telegram(text)

    parts = []
    parts.append("log: " + ("OK" if log_ok else f"FAIL ({log_err})"))
    parts.append("telegram: " + ("OK" if tg_ok else f"skip ({tg_err})"))
    print(" | ".join(parts))

    return 0 if opts["status"] != "error" else 1


if __name__ == "__main__":
    sys.exit(main())
