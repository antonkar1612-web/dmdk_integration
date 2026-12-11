const statuses = ['PENDING', 'SENT', 'CHECKING', 'SUCCESS', 'FAILED', 'DUPLICATE', 'MANUAL_REVIEW']
const methods = ['SendBatch', 'CheckBatch', 'SendSpecification', 'SendContract']

const controlClass =
  'h-8 rounded-md border border-input bg-card px-2.5 text-[13px] text-foreground focus-visible:outline-2 focus-visible:outline-ring'

function Select({ id, label, options, allLabel }: { id: string; label: string; options: string[]; allLabel: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </label>
      <select id={id} defaultValue="" className={`${controlClass} min-w-40`}>
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  )
}

export function Filters() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-wrap items-end gap-3 rounded-md border border-border bg-card p-4"
    >
      <Select id="priority" label="Приоритет" options={['Высокий', 'Обычный']} allLabel="Все" />
      <Select id="status" label="Статус" options={statuses} allLabel="Все" />
      <Select id="method" label="Метод" options={methods} allLabel="Все" />
      <div className="flex min-w-60 flex-1 flex-col gap-1">
        <label htmlFor="search" className="text-xs text-muted-foreground">
          Поиск
        </label>
        <div className="relative">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            id="search"
            type="search"
            placeholder="ID, messageId, бизнес-данные"
            className={`${controlClass} w-full pl-8`}
          />
        </div>
      </div>
      <button
        type="submit"
        className="h-8 rounded-md bg-primary px-4 text-[13px] font-medium text-primary-foreground hover:bg-primary/90"
      >
        Применить
      </button>
    </form>
  )
}
