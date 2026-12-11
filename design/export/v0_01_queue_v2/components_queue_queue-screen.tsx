'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import {
  formatTime,
  INITIAL_ROWS,
  STATUS_ORDER,
  type RequestRow,
  type Status,
} from '@/lib/requests-data'
import { EMPTY_FILTERS, Filters, type FilterState } from './filters'
import { PlusIcon, RefreshIcon, RetryIcon, ReviewIcon } from './icons'
import { RequestDrawer } from './request-drawer'
import { canRetry, canReview, RequestsTable } from './requests-table'
import { Sidebar } from './sidebar'
import { SummaryBar } from './summary-bar'
import { Toasts, type Toast } from './toasts'
import { Topbar, type Role } from './topbar'
import { btn, btnPrimary } from './ui'

export function QueueScreen() {
  const [role, setRole] = useState<Role>('Техподдержка')
  const [rows, setRows] = useState<RequestRow[]>(INITIAL_ROWS)
  const [draft, setDraft] = useState<FilterState>(EMPTY_FILTERS)
  const [applied, setApplied] = useState<FilterState>(EMPTY_FILTERS)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [openId, setOpenId] = useState<string | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [refreshedAt, setRefreshedAt] = useState<number | null>(null)
  const toastId = useRef(0)

  const canAct = role !== 'Руководитель'

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const notify = useCallback(
    (text: string, kind: Toast['kind'] = 'success') => {
      const id = ++toastId.current
      setToasts((t) => [...t.slice(-3), { id, kind, text }])
      setTimeout(() => dismiss(id), 4500)
    },
    [dismiss],
  )

  const counts = useMemo(() => {
    const c = Object.fromEntries(STATUS_ORDER.map((s) => [s, 0])) as Record<Status, number>
    rows.forEach((r) => (c[r.status] += 1))
    return c
  }, [rows])

  const methods = useMemo(() => Array.from(new Set(INITIAL_ROWS.map((r) => r.method))).sort(), [])

  const visible = useMemo(() => {
    const q = applied.q.trim().toLowerCase()
    return rows.filter(
      (r) =>
        (applied.priority === 'ALL' || r.priority === applied.priority) &&
        (applied.status === 'ALL' || r.status === applied.status) &&
        (applied.method === 'ALL' || r.method === applied.method) &&
        (!q ||
          [r.id, r.messageId, r.business, r.org.name, r.errorCode ?? '']
            .join(' ')
            .toLowerCase()
            .includes(q)),
    )
  }, [rows, applied])

  const applyStatus = (s: Status | 'ALL') => {
    const next = { ...draft, status: s }
    setDraft(next)
    setApplied({ ...applied, status: s })
  }

  const reset = () => {
    setDraft(EMPTY_FILTERS)
    setApplied(EMPTY_FILTERS)
  }

  const mutate = (ids: string[], status: Status, allowed: (s: Status) => boolean) => {
    const now = new Date().toISOString()
    const target = new Set(ids.filter((id) => allowed(rows.find((r) => r.id === id)!.status)))
    setRows((prev) =>
      prev.map((r) =>
        target.has(r.id)
          ? { ...r, status, updatedAt: now, durationMs: null, ...(status === 'PENDING' ? { errorCode: null, errorText: null } : {}) }
          : r,
      ),
    )
    return { done: target.size, skipped: ids.length - target.size }
  }

  const retry = (ids: string[]) => {
    const { done, skipped } = mutate(ids, 'PENDING', canRetry)
    if (done) notify(`Повторная отправка поставлена в очередь: ${done} шт.${skipped ? ` Пропущено: ${skipped} (статус не допускает повтор).` : ''}`)
    else notify('Повтор возможен только для запросов в статусах FAILED и MANUAL_REVIEW.', 'warning')
    setSelected(new Set())
  }

  const review = (ids: string[]) => {
    const { done, skipped } = mutate(ids, 'MANUAL_REVIEW', canReview)
    if (done) notify(`Передано на ручной разбор: ${done} шт.${skipped ? ` Пропущено: ${skipped}.` : ''}`)
    else notify('На ручной разбор можно передать запросы в статусах FAILED, CHECKING, DUPLICATE.', 'warning')
    setSelected(new Set())
  }

  const refresh = () => {
    setRefreshedAt(Date.now())
    notify('Очередь обновлена: данные актуальны на текущий момент.', 'info')
  }

  const createTask = () => {
    const failed = rows.filter((r) => selected.has(r.id) && canRetry(r.status))
    if (failed.length === 0) {
      notify('Выберите в таблице запросы со статусом FAILED или MANUAL_REVIEW для повторного задания.', 'warning')
      return
    }
    notify(`Создано повторное задание ЗД-${String(Date.now()).slice(-5)}: запросов — ${failed.length}.`)
    setSelected(new Set())
  }

  const toggle = (id: string) =>
    setSelected((prev) => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  const toggleAll = () =>
    setSelected((prev) =>
      visible.every((r) => prev.has(r.id)) ? new Set() : new Set(visible.map((r) => r.id)),
    )

  const openRow = rows.find((r) => r.id === openId) ?? null
  const closeDrawer = useCallback(() => setOpenId(null), [])
  const selectedIds = Array.from(selected)

  return (
    <div className="flex h-screen flex-col">
      <Topbar role={role} onRoleChange={setRole} />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="flex flex-col gap-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-[20px] font-semibold leading-7">Очередь запросов</h1>
                <p className="text-[12px] text-muted-foreground">
                  Все исходящие запросы в ГИИС ДМДК
                  {refreshedAt && ` · обновлено в ${formatTime(refreshedAt)}`}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" className={btn} onClick={refresh}>
                  <RefreshIcon width={14} height={14} />
                  Обновить
                </button>
                <button type="button" className={btnPrimary} disabled={!canAct} onClick={createTask}>
                  <PlusIcon width={14} height={14} />
                  Создать повторное задание
                </button>
              </div>
            </div>

            {!canAct && (
              <p className="rounded-sm border border-border bg-secondary px-3 py-2 text-[12px] text-muted-foreground">
                Роль «Руководитель»: режим просмотра. Повторы и передача на ручной разбор недоступны.
              </p>
            )}

            <SummaryBar counts={counts} total={rows.length} active={applied.status} onSelect={applyStatus} />

            <Filters
              value={draft}
              methods={methods}
              onChange={setDraft}
              onApply={() => setApplied(draft)}
              onReset={reset}
            />

            {selected.size > 0 && (
              <div
                role="region"
                aria-label="Массовые действия"
                className="flex flex-wrap items-center gap-3 rounded-sm border border-primary/40 bg-primary-soft px-4 py-2"
              >
                <span className="text-[13px] font-medium">Выбрано: {selected.size}</span>
                <button type="button" className={btn} disabled={!canAct} onClick={() => retry(selectedIds)}>
                  <RetryIcon width={14} height={14} />
                  Повторить
                </button>
                <button type="button" className={btn} disabled={!canAct} onClick={() => review(selectedIds)}>
                  <ReviewIcon width={14} height={14} />
                  На ручной разбор
                </button>
                <button
                  type="button"
                  className="ml-auto text-[13px] text-primary hover:underline"
                  onClick={() => setSelected(new Set())}
                >
                  Снять выбор
                </button>
              </div>
            )}

            <RequestsTable
              rows={visible}
              selected={selected}
              canAct={canAct}
              onToggle={toggle}
              onToggleAll={toggleAll}
              onOpen={setOpenId}
              onRetry={(id) => retry([id])}
              onReview={(id) => review([id])}
            />

            <p className="text-[12px] text-muted-foreground">
              Показано {visible.length} из {rows.length} запросов
            </p>
          </div>
        </main>
      </div>

      {openRow && (
        <RequestDrawer
          row={openRow}
          canAct={canAct}
          onClose={closeDrawer}
          onRetry={(id) => retry([id])}
          onReview={(id) => review([id])}
          onCopy={(what) => notify(`Скопировано: ${what}.`, 'info')}
        />
      )}
      <Toasts items={toasts} onDismiss={dismiss} />
    </div>
  )
}
