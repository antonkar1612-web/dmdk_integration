import { STATUS_META, type Priority, type Status, PRIORITY_LABEL } from '@/lib/requests-data'

export function StatusBadge({ status }: { status: Status }) {
  const meta = STATUS_META[status]
  return (
    <span
      title={`${meta.label}: ${meta.hint}`}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-0.5 text-[11px] font-semibold tracking-wide ${meta.badge}`}
    >
      <span className={`size-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      {status}
    </span>
  )
}

export function PriorityTag({ priority }: { priority: Priority }) {
  const high = priority === 'HIGH'
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap text-[13px] ${
        high ? 'font-semibold text-destructive' : 'text-muted-foreground'
      }`}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
        {high ? <path d="M6 1 11 9H1L6 1Z" /> : <rect x="1" y="5" width="10" height="2" rx="1" />}
      </svg>
      {PRIORITY_LABEL[priority]}
    </span>
  )
}
