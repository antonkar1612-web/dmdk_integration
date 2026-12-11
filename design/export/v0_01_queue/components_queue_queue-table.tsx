import { cn } from '@/lib/utils'

type Status = 'PENDING' | 'SENT' | 'CHECKING' | 'SUCCESS' | 'FAILED' | 'DUPLICATE' | 'MANUAL_REVIEW'

type Row = {
  id: string
  method: string
  status: Status
  high: boolean
  data: string
  time: string
  duration: string
  error?: string
}

const rows: Row[] = [
  { id: '#001234', method: 'SendBatch', status: 'CHECKING', high: true, data: 'Партия ДК-2024-001 · алмаз 2.5ct', time: '12.12.2026 09:15', duration: '2ч 15м' },
  { id: '#001233', method: 'SendBatch', status: 'SUCCESS', high: false, data: 'Партия ДК-2024-002 · золото 585, 120 г', time: '12.12.2026 08:47', duration: '4м 12с' },
  { id: '#001232', method: 'SendSpecification', status: 'FAILED', high: true, data: 'Спецификация СП-2024-117 · серебро 925', time: '12.12.2026 08:30', duration: '1ч 02м', error: 'E1024: Не найден ИНП' },
  { id: '#001231', method: 'SendContract', status: 'SENT', high: false, data: 'Договор Д-2026/0458 · ООО «Ювелир-Центр»', time: '12.12.2026 08:12', duration: '58м' },
  { id: '#001230', method: 'SendBatch', status: 'MANUAL_REVIEW', high: true, data: 'Партия ДК-2024-004 · бриллиант 1.2ct', time: '11.12.2026 17:55', duration: '15ч 20м' },
  { id: '#001229', method: 'CheckBatch', status: 'SUCCESS', high: false, data: 'Партия ДК-2024-003 · платина 950, 45 г', time: '11.12.2026 16:40', duration: '2м 40с' },
  { id: '#001228', method: 'SendBatch', status: 'DUPLICATE', high: false, data: 'Партия ДК-2024-003 · платина 950, 45 г', time: '11.12.2026 16:38', duration: '1м 05с' },
]

const statusClass: Record<Status, string> = {
  PENDING: 'bg-st-pending-bg text-st-pending-fg',
  SENT: 'bg-st-sent-bg text-st-sent-fg',
  CHECKING: 'bg-st-checking-bg text-st-checking-fg',
  SUCCESS: 'bg-st-success-bg text-st-success-fg',
  FAILED: 'bg-st-failed-bg text-st-failed-fg',
  DUPLICATE: 'bg-st-duplicate-bg text-st-duplicate-fg',
  MANUAL_REVIEW: 'bg-st-manual-bg text-st-manual-fg',
}

function Priority({ high }: { high: boolean }) {
  return (
    <span className={high ? 'text-destructive' : 'text-muted-foreground'} title={high ? 'Высокий' : 'Обычный'}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" role="img" aria-label={high ? 'Высокий приоритет' : 'Обычный приоритет'}>
        <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

const headers = ['Приоритет', 'ID', 'Метод', 'Статус', 'Бизнес-данные', 'Время', 'Длительность', 'Ошибка', 'Действия']

export function QueueTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1080px] border-collapse text-[13px]">
        <thead>
          <tr className="border-b border-border bg-muted text-left text-xs font-semibold text-muted-foreground">
            <th scope="col" className="w-10 px-4 py-2.5">
              <input type="checkbox" aria-label="Выбрать все" className="size-3.5 accent-primary" />
            </th>
            {headers.map((h) => (
              <th key={h} scope="col" className="whitespace-nowrap px-3 py-2.5">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-border last:border-b-0 hover:bg-accent/60">
              <td className="px-4 py-3">
                <input type="checkbox" aria-label={`Выбрать запрос ${r.id}`} className="size-3.5 accent-primary" />
              </td>
              <td className="px-3 py-3">
                <Priority high={r.high} />
              </td>
              <td className="px-3 py-3 font-mono text-xs text-foreground">{r.id}</td>
              <td className="whitespace-nowrap px-3 py-3">{r.method}</td>
              <td className="px-3 py-3">
                <span
                  className={cn(
                    'inline-block whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-semibold',
                    statusClass[r.status],
                  )}
                >
                  {r.status}
                </span>
              </td>
              <td className="px-3 py-3 text-foreground">{r.data}</td>
              <td className="whitespace-nowrap px-3 py-3 text-muted-foreground">{r.time}</td>
              <td className="whitespace-nowrap px-3 py-3 text-muted-foreground">{r.duration}</td>
              <td className="whitespace-nowrap px-3 py-3 text-destructive">
                {r.error ?? <span className="text-muted-foreground">—</span>}
              </td>
              <td className="px-3 py-3">
                <a href="#" className="font-medium text-primary hover:underline">
                  Открыть
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
