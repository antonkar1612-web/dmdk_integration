'use client'

import { useEffect, useRef, useState } from 'react'
import {
  buildHistory,
  buildXml,
  formatDateTime,
  formatDuration,
  STATUS_META,
  type RequestRow,
} from '@/lib/requests-data'
import { CloseIcon, CopyIcon, RetryIcon, ReviewIcon } from './icons'
import { canRetry, canReview } from './requests-table'
import { PriorityTag, StatusBadge } from './status-badge'
import { btn, btnPrimary } from './ui'

interface Props {
  row: RequestRow
  canAct: boolean
  onClose: () => void
  onRetry: (id: string) => void
  onReview: (id: string) => void
  onCopy: (what: string) => void
}

const TABS = [
  { id: 'overview', label: 'Обзор' },
  { id: 'history', label: 'История попыток' },
  { id: 'xml', label: 'XML' },
] as const

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[150px_1fr] gap-3 border-b border-border py-2 last:border-b-0">
      <dt className="text-[12px] text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  )
}

export function RequestDrawer({ row, canAct, onClose, onRetry, onReview, onCopy }: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('overview')
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const history = buildHistory(row)
  const xml = buildXml(row)

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-topbar/40" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Карточка запроса ${row.id}`}
        className="relative flex h-full w-full max-w-[560px] flex-col border-l border-border bg-card shadow-xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-mono text-[16px] font-semibold">{row.id}</h2>
              <StatusBadge status={row.status} />
              <PriorityTag priority={row.priority} />
            </div>
            <p className="mt-1 text-pretty text-[13px] text-muted-foreground">{row.business}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Закрыть карточку"
            className="rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
          >
            <CloseIcon />
          </button>
        </header>

        <div role="tablist" aria-label="Разделы карточки" className="flex border-b border-border px-5">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`-mb-px border-b-2 px-3 py-2.5 text-[13px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                tab === t.id
                  ? 'border-primary font-medium text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4" role="tabpanel">
          {tab === 'overview' && (
            <div className="flex flex-col gap-4">
              {row.errorCode && (
                <div className="rounded-sm border border-destructive/40 bg-destructive-soft p-3">
                  <div className="font-mono text-[12px] font-semibold text-destructive">
                    {row.errorCode}
                  </div>
                  <p className="mt-0.5 text-pretty text-[13px]">{row.errorText}</p>
                </div>
              )}
              <dl>
                <Field label="Операция">{row.operation}</Field>
                <Field label="Метод ГИИС">
                  <span className="font-mono text-[12px]">{row.method}</span>
                </Field>
                <Field label="Статус">{STATUS_META[row.status].hint}</Field>
                <Field label="Организация">{row.org.name}</Field>
                <Field label="ИНН">
                  <span className="font-mono text-[12px]">{row.org.inn}</span>
                </Field>
                <Field label="messageId">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[12px]">{row.messageId}</span>
                    <button
                      type="button"
                      aria-label="Скопировать messageId"
                      title="Скопировать messageId"
                      onClick={() => {
                        void navigator.clipboard?.writeText(row.messageId)
                        onCopy('messageId')
                      }}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <CopyIcon width={14} height={14} />
                    </button>
                  </span>
                </Field>
                <Field label="Создан">{formatDateTime(row.createdAt)}</Field>
                <Field label="Обновлён">{formatDateTime(row.updatedAt)}</Field>
                <Field label="Длительность">{formatDuration(row.durationMs)}</Field>
                <Field label="Попытки">
                  {row.attempts} из {row.maxAttempts}
                </Field>
              </dl>
            </div>
          )}

          {tab === 'history' &&
            (history.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                Попыток отправки ещё не было — запрос ожидает в очереди.
              </p>
            ) : (
              <ol className="flex flex-col">
                {history.map((h) => (
                  <li key={h.n} className="flex gap-3 border-b border-border py-3 last:border-b-0">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[12px] font-semibold tabular-nums">
                      {h.n}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={h.outcome} />
                        <span className="text-[12px] tabular-nums text-muted-foreground">
                          {h.time}
                        </span>
                      </div>
                      <p className="mt-1 text-pretty text-[13px]">{h.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ))}

          {tab === 'xml' && (
            <div className="flex flex-col gap-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  className={btn}
                  onClick={() => {
                    void navigator.clipboard?.writeText(xml)
                    onCopy('XML запроса')
                  }}
                >
                  <CopyIcon width={14} height={14} />
                  Скопировать XML
                </button>
              </div>
              <pre className="overflow-x-auto rounded-sm border border-border bg-secondary p-3 font-mono text-[12px] leading-5">
                {xml}
              </pre>
            </div>
          )}
        </div>

        <footer className="flex flex-wrap justify-end gap-2 border-t border-border px-5 py-3">
          <button type="button" className={btn} onClick={onClose}>
            Закрыть
          </button>
          <button
            type="button"
            className={btn}
            disabled={!canAct || !canReview(row.status)}
            onClick={() => onReview(row.id)}
          >
            <ReviewIcon width={14} height={14} />
            На ручной разбор
          </button>
          <button
            type="button"
            className={btnPrimary}
            disabled={!canAct || !canRetry(row.status)}
            onClick={() => onRetry(row.id)}
          >
            <RetryIcon width={14} height={14} />
            Повторить отправку
          </button>
        </footer>
      </aside>
    </div>
  )
}
