import { PRIORITY_LABEL, STATUS_META, STATUS_ORDER, type Priority, type Status } from '@/lib/requests-data'
import { SearchIcon } from './icons'
import { btn, btnPrimary, field } from './ui'

export interface FilterState {
  priority: Priority | 'ALL'
  status: Status | 'ALL'
  method: string
  q: string
}

export const EMPTY_FILTERS: FilterState = { priority: 'ALL', status: 'ALL', method: 'ALL', q: '' }

interface Props {
  value: FilterState
  methods: string[]
  onChange: (v: FilterState) => void
  onApply: () => void
  onReset: () => void
}

function Label({ id, children }: { id: string; children: string }) {
  return (
    <label htmlFor={id} className="text-[12px] font-medium text-muted-foreground">
      {children}
    </label>
  )
}

export function Filters({ value, methods, onChange, onApply, onReset }: Props) {
  const set = <K extends keyof FilterState>(k: K, v: FilterState[K]) => onChange({ ...value, [k]: v })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onApply()
      }}
      className="flex flex-wrap items-end gap-3 rounded-sm border border-border bg-card p-4"
    >
      <div className="flex flex-col gap-1">
        <Label id="f-priority">Приоритет</Label>
        <select
          id="f-priority"
          className={`${field} w-36`}
          value={value.priority}
          onChange={(e) => set('priority', e.target.value as FilterState['priority'])}
        >
          <option value="ALL">Все</option>
          {(Object.keys(PRIORITY_LABEL) as Priority[]).map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABEL[p]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <Label id="f-status">Статус</Label>
        <select
          id="f-status"
          className={`${field} w-44`}
          value={value.status}
          onChange={(e) => set('status', e.target.value as FilterState['status'])}
        >
          <option value="ALL">Все</option>
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {s} · {STATUS_META[s].label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <Label id="f-method">Метод</Label>
        <select
          id="f-method"
          className={`${field} w-44`}
          value={value.method}
          onChange={(e) => set('method', e.target.value)}
        >
          <option value="ALL">Все</option>
          {methods.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="flex min-w-[240px] flex-1 flex-col gap-1">
        <Label id="f-search">Поиск</Label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            id="f-search"
            type="search"
            className={`${field} w-full pl-8`}
            placeholder="ID, messageId, партия, документ"
            value={value.q}
            onChange={(e) => set('q', e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button type="submit" className={btnPrimary}>
          Применить
        </button>
        <button type="button" className={btn} onClick={onReset}>
          Сбросить
        </button>
      </div>
    </form>
  )
}
