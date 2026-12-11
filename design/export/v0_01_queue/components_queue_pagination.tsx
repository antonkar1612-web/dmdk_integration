import { cn } from '@/lib/utils'

const pages: (number | '…')[] = [1, 2, 3, '…', 63]

const btn =
  'inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-border bg-card px-2 text-[13px] text-foreground hover:bg-muted'

export function Pagination() {
  return (
    <div className="flex items-center justify-between border-t border-border px-4 py-3">
      <p className="text-[13px] text-muted-foreground">Показано 1-20 из 1247</p>
      <nav aria-label="Страницы" className="flex items-center gap-1">
        <button type="button" disabled aria-label="Предыдущая страница" className={cn(btn, 'text-muted-foreground opacity-50')}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {pages.map((p, i) =>
          p === '…' ? (
            <span key={i} className="px-1.5 text-muted-foreground">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={p === 1 ? 'page' : undefined}
              className={cn(btn, p === 1 && 'border-primary bg-primary font-medium text-primary-foreground hover:bg-primary')}
            >
              {p}
            </button>
          ),
        )}
        <button type="button" aria-label="Следующая страница" className={btn}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </nav>
    </div>
  )
}
