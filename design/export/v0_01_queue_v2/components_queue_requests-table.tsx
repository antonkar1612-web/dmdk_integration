import { formatDateTime, formatDuration, type RequestRow, type Status } from '@/lib/requests-data'
import { EyeIcon, RetryIcon, ReviewIcon } from './icons'
import { PriorityTag, StatusBadge } from './status-badge'
import { iconBtn } from './ui'

export const canRetry = (s: Status) => s === 'FAILED' || s === 'MANUAL_REVIEW'
export const canReview = (s: Status) => s === 'FAILED' || s === 'CHECKING' || s === 'DUPLICATE'

interface Props {
  rows: RequestRow[]
  selected: Set<string>
  canAct: boolean
  onToggle: (id: string) => void
  onToggleAll: () => void
  onOpen: (id: string) => void
  onRetry: (id: string) => void
  onReview: (id: string) => void
}

const TH = 'px-3 py-2 text-left text-[12px] font-semibold text-muted-foreground whitespace-nowrap'

export function RequestsTable({
  rows,
  selected,
  canAct,
  onToggle,
  onToggleAll,
  onOpen,
  onRetry,
  onReview,
}: Props) {
  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r.id))
  const someSelected = rows.some((r) => selected.has(r.id))

  return (
    <div className="overflow-x-auto rounded-sm border border-border bg-card">
      <table className="w-full min-w-[1240px] border-collapse">
        <thead className="border-b border-border bg-secondary">
          <tr>
            <th className="w-10 px-3 py-2">
              <input
                type="checkbox"
                aria-label="Выбрать все строки"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = !allSelected && someSelected
                }}
                onChange={onToggleAll}
                className="size-4 accent-primary"
              />
            </th>
            <th className={TH}>ID / messageId</th>
            <th className={TH}>Приоритет</th>
            <th className={TH}>Метод</th>
            <th className={TH}>Статус</th>
            <th className={TH}>Бизнес-данные</th>
            <th className={TH}>Создан / обновлён</th>
            <th className={`${TH} text-right`}>Длит.</th>
            <th className={`${TH} text-center`}>Попытки</th>
            <th className={TH}>Ошибка</th>
            <th className={`${TH} text-right`}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={11} className="px-4 py-12 text-center text-muted-foreground">
                По заданным фильтрам запросов не найдено
              </td>
            </tr>
          )}
          {rows.map((r) => {
            const isSel = selected.has(r.id)
            return (
              <tr
                key={r.id}
                className={`border-b border-border last:border-b-0 ${
                  isSel ? 'bg-primary-soft' : 'hover:bg-accent/60'
                }`}
              >
                <td className="px-3 py-2.5 align-top">
                  <input
                    type="checkbox"
                    aria-label={`Выбрать ${r.id}`}
                    checked={isSel}
                    onChange={() => onToggle(r.id)}
                    className="mt-0.5 size-4 accent-primary"
                  />
                </td>
                <td className="px-3 py-2.5 align-top">
                  <button
                    type="button"
                    onClick={() => onOpen(r.id)}
                    className="font-mono text-[13px] font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {r.id}
                  </button>
                  <div className="font-mono text-[11px] text-muted-foreground" title={r.messageId}>
                    {r.messageId.slice(0, 8)}…{r.messageId.slice(-4)}
                  </div>
                </td>
                <td className="px-3 py-2.5 align-top">
                  <PriorityTag priority={r.priority} />
                </td>
                <td className="px-3 py-2.5 align-top font-mono text-[12px]">{r.method}</td>
                <td className="px-3 py-2.5 align-top">
                  <StatusBadge status={r.status} />
                </td>
                <td className="max-w-[280px] px-3 py-2.5 align-top">
                  <div className="text-pretty">{r.business}</div>
                  <div className="text-[11px] text-muted-foreground">{r.org.name}</div>
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 align-top text-[12px] tabular-nums">
                  <div>{formatDateTime(r.createdAt)}</div>
                  <div className="text-muted-foreground">{formatDateTime(r.updatedAt)}</div>
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right align-top tabular-nums">
                  {formatDuration(r.durationMs)}
                </td>
                <td className="px-3 py-2.5 text-center align-top tabular-nums">
                  <span
                    className={
                      r.attempts >= r.maxAttempts && r.status === 'FAILED'
                        ? 'font-semibold text-destructive'
                        : ''
                    }
                  >
                    {r.attempts}/{r.maxAttempts}
                  </span>
                </td>
                <td className="max-w-[260px] px-3 py-2.5 align-top">
                  {r.errorCode ? (
                    <div className="text-pretty">
                      <span className="font-mono text-[12px] font-semibold text-destructive">
                        {r.errorCode}
                      </span>
                      <div className="line-clamp-2 text-[12px] text-muted-foreground">
                        {r.errorText}
                      </div>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-3 py-2 text-right align-top">
                  <div className="inline-flex gap-0.5">
                    <button
                      type="button"
                      className={iconBtn}
                      aria-label={`Открыть карточку ${r.id}`}
                      title="Открыть карточку"
                      onClick={() => onOpen(r.id)}
                    >
                      <EyeIcon />
                    </button>
                    <button
                      type="button"
                      className={iconBtn}
                      aria-label={`Повторить отправку ${r.id}`}
                      title={canAct ? 'Повторить отправку' : 'Недоступно для роли «Руководитель»'}
                      disabled={!canAct || !canRetry(r.status)}
                      onClick={() => onRetry(r.id)}
                    >
                      <RetryIcon />
                    </button>
                    <button
                      type="button"
                      className={iconBtn}
                      aria-label={`Передать ${r.id} на ручной разбор`}
                      title={canAct ? 'На ручной разбор' : 'Недоступно для роли «Руководитель»'}
                      disabled={!canAct || !canReview(r.status)}
                      onClick={() => onReview(r.id)}
                    >
                      <ReviewIcon />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
