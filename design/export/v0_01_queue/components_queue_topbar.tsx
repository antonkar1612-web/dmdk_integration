'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const roles = ['Техподдержка', 'Админ-Аналитик', 'Руководитель']

export function Topbar() {
  const [role, setRole] = useState(roles[0])

  return (
    <header className="flex h-[52px] shrink-0 items-center justify-between bg-topbar px-5 text-topbar-foreground">
      <div className="flex items-center gap-2.5">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2l7 4v8l-7 4-7-4V6l7-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M3 6l7 4 7-4M10 10v8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <span className="text-sm font-semibold">Сервис интеграции ГИИС ДМДК</span>
      </div>

      <div role="radiogroup" aria-label="Роль" className="flex gap-1 rounded-md bg-topbar-foreground/10 p-1">
        {roles.map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={role === r}
            onClick={() => setRole(r)}
            className={cn(
              'rounded px-3 py-1 text-[13px] transition-colors',
              role === r
                ? 'bg-primary font-medium text-primary-foreground'
                : 'text-topbar-foreground/70 hover:bg-topbar-foreground/10 hover:text-topbar-foreground',
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 text-[13px] text-topbar-foreground/85">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="5.5" r="2.75" stroke="currentColor" strokeWidth="1.25" />
          <path d="M2.5 14c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        ivanov@company.ru
      </div>
    </header>
  )
}
