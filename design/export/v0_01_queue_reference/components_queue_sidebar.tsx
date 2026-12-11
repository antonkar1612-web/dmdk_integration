import { cn } from '@/lib/utils'

type Item = { label: string; badge?: number; active?: boolean; icon: React.ReactNode }

const stroke = { stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const sections: { title: string; items: Item[] }[] = [
  {
    title: 'Оперативная работа',
    items: [
      {
        label: 'Очередь запросов',
        badge: 12,
        active: true,
        icon: <path d="M2 4h12M2 8h12M2 12h8" {...stroke} />,
      },
      {
        label: 'Мониторинг обмена',
        icon: <path d="M1.5 8h3l2-5 3 10 2-5h3" {...stroke} />,
      },
    ],
  },
  {
    title: 'Диагностика',
    items: [
      {
        label: 'Сверка ГИИС↔CADAS',
        icon: <path d="M2 5h10M9.5 2.5L12 5 9.5 7.5M14 11H4M6.5 8.5L4 11l2.5 2.5" {...stroke} />,
      },
      {
        label: 'База знаний ошибок',
        badge: 3,
        icon: <path d="M3 2.5h7a2 2 0 012 2v9H5a2 2 0 01-2-2v-9zM5.5 6h4M5.5 8.5h4" {...stroke} />,
      },
    ],
  },
  {
    title: 'Задания',
    items: [
      {
        label: 'Повторные задания',
        icon: <path d="M13 8a5 5 0 11-1.5-3.5M13 2.5v3h-3" {...stroke} />,
      },
    ],
  },
]

export function Sidebar() {
  return (
    <nav aria-label="Основная навигация" className="w-[220px] shrink-0 overflow-y-auto border-r border-border bg-sidebar py-3">
      {sections.map((section) => (
        <div key={section.title} className="mb-3">
          <div className="px-5 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {section.title}
          </div>
          <ul>
            {section.items.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  aria-current={item.active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2.5 border-l-[3px] px-4 py-2 text-[13px] transition-colors',
                    item.active
                      ? 'border-primary bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                      : 'border-transparent text-sidebar-foreground hover:bg-muted',
                  )}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0" aria-hidden="true">
                    {item.icon}
                  </svg>
                  <span className="flex-1">{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={cn(
                        'min-w-5 rounded-full px-1.5 text-center text-[11px] font-semibold leading-5',
                        item.active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground',
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
