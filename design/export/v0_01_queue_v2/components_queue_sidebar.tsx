import type { ReactNode } from 'react'
import { BookIcon, CompareIcon, ListIcon, PulseIcon, TasksIcon } from './icons'

interface NavItem {
  label: string
  icon: ReactNode
  badge?: number
  active?: boolean
}

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Оперативная работа',
    items: [
      { label: 'Очередь запросов', icon: <ListIcon />, badge: 12, active: true },
      { label: 'Мониторинг', icon: <PulseIcon /> },
    ],
  },
  {
    title: 'Диагностика',
    items: [
      { label: 'Сверка ГИИС↔CADAS', icon: <CompareIcon /> },
      { label: 'База знаний', icon: <BookIcon />, badge: 3 },
    ],
  },
  {
    title: 'Задания',
    items: [{ label: 'Повторные задания', icon: <TasksIcon /> }],
  },
]

export function Sidebar() {
  return (
    <nav
      aria-label="Основная навигация"
      className="hidden w-[220px] shrink-0 overflow-y-auto border-r border-sidebar-border bg-sidebar py-3 md:block"
    >
      {GROUPS.map((group) => (
        <div key={group.title} className="mb-4">
          <div className="px-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {group.title}
          </div>
          <ul>
            {group.items.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  aria-current={item.active ? 'page' : undefined}
                  className={`flex w-full items-center gap-2.5 border-l-[3px] px-4 py-2 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                    item.active
                      ? 'border-primary bg-primary-soft font-medium text-primary'
                      : 'border-transparent text-sidebar-foreground hover:bg-accent'
                  }`}
                >
                  <span className={item.active ? 'text-primary' : 'text-muted-foreground'}>
                    {item.icon}
                  </span>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`min-w-5 rounded-full px-1.5 text-center text-[11px] font-semibold leading-5 ${
                        item.active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-destructive text-destructive-foreground'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
