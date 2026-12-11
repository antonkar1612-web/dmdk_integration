import { Topbar } from '@/components/queue/topbar'
import { Sidebar } from '@/components/queue/sidebar'
import { Filters } from '@/components/queue/filters'
import { QueueTable } from '@/components/queue/queue-table'
import { Pagination } from '@/components/queue/pagination'

export default function Page() {
  return (
    <div className="flex h-screen flex-col bg-background text-sm text-foreground">
      <Topbar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl font-semibold">Очередь запросов</h1>
            <div className="flex gap-2">
              <button
                type="button"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-3 text-[13px] font-medium hover:bg-muted"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M13 8a5 5 0 11-1.5-3.5M13 2.5v3h-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Обновить
              </button>
              <button
                type="button"
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-[13px] font-medium text-primary-foreground hover:bg-primary/90"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
                Создать повторное задание
              </button>
            </div>
          </div>

          <Filters />

          <section aria-label="Таблица запросов" className="mt-4 rounded-md border border-border bg-card">
            <QueueTable />
            <Pagination />
          </section>
        </main>
      </div>
    </div>
  )
}
