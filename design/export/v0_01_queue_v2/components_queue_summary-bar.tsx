import { STATUS_META, STATUS_ORDER, type Status } from '@/lib/requests-data'

interface Props {
  counts: Record<Status, number>
  total: number
  active: Status | 'ALL'
  onSelect: (s: Status | 'ALL') => void
}

export function SummaryBar({ counts, total, active, onSelect }: Props) {
  const cell = (selected: boolean) =>
    `flex min-w-[104px] flex-1 flex-col items-start gap-0.5 border-r border-border px-4 py-2.5 text-left transition-colors last:border-r-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
      selected ? 'bg-primary-soft' : 'hover:bg-accent'
    }`

  return (
    <div
      role="group"
      aria-label="Сводка по статусам"
      className="flex overflow-x-auto rounded-sm border border-border bg-card"
    >
      <button
        type="button"
        aria-pressed={active === 'ALL'}
        onClick={() => onSelect('ALL')}
        className={cell(active === 'ALL')}
      >
        <span className="text-[20px] font-semibold leading-6 tabular-nums">{total}</span>
        <span className="text-[12px] text-muted-foreground">Все запросы</span>
      </button>
      {STATUS_ORDER.map((s) => {
        const meta = STATUS_META[s]
        return (
          <button
            key={s}
            type="button"
            aria-pressed={active === s}
            onClick={() => onSelect(active === s ? 'ALL' : s)}
            title={meta.hint}
            className={cell(active === s)}
          >
            <span
              className={`text-[20px] font-semibold leading-6 tabular-nums ${
                counts[s] === 0 ? 'text-muted-foreground' : ''
              }`}
            >
              {counts[s]}
            </span>
            <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <span className={`size-2 rounded-full ${meta.dot}`} aria-hidden="true" />
              {meta.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
