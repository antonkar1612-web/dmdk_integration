export type Status =
  | 'PENDING'
  | 'SENT'
  | 'CHECKING'
  | 'SUCCESS'
  | 'FAILED'
  | 'DUPLICATE'
  | 'MANUAL_REVIEW'

export type Priority = 'HIGH' | 'NORMAL'

export const STATUS_ORDER: Status[] = [
  'PENDING',
  'SENT',
  'CHECKING',
  'SUCCESS',
  'FAILED',
  'DUPLICATE',
  'MANUAL_REVIEW',
]

export const STATUS_META: Record<
  Status,
  { label: string; hint: string; badge: string; dot: string }
> = {
  PENDING: {
    label: 'В очереди',
    hint: 'Ожидает отправки в ГИИС',
    badge: 'bg-st-pending-soft text-st-pending',
    dot: 'bg-st-pending',
  },
  SENT: {
    label: 'Отправлен',
    hint: 'Отправлен, ответ ГИИС ещё не получен',
    badge: 'bg-st-sent-soft text-st-sent',
    dot: 'bg-st-sent',
  },
  CHECKING: {
    label: 'Проверка',
    hint: 'Идёт запрос статуса обработки в ГИИС',
    badge: 'bg-st-checking-soft text-st-checking',
    dot: 'bg-st-checking',
  },
  SUCCESS: {
    label: 'Успешно',
    hint: 'ГИИС принял запрос',
    badge: 'bg-st-success-soft text-st-success',
    dot: 'bg-st-success',
  },
  FAILED: {
    label: 'Ошибка',
    hint: 'Запрос отклонён или не доставлен',
    badge: 'bg-st-failed-soft text-st-failed',
    dot: 'bg-st-failed',
  },
  DUPLICATE: {
    label: 'Дубликат',
    hint: 'ГИИС сообщил, что запись уже зарегистрирована',
    badge: 'bg-st-duplicate-soft text-st-duplicate',
    dot: 'bg-st-duplicate',
  },
  MANUAL_REVIEW: {
    label: 'Ручной разбор',
    hint: 'Требуется решение сотрудника',
    badge: 'bg-st-review-soft text-st-review',
    dot: 'bg-st-review',
  },
}

export const PRIORITY_LABEL: Record<Priority, string> = {
  HIGH: 'Высокий',
  NORMAL: 'Обычный',
}

export interface Organization {
  name: string
  inn: string
}

export interface RequestRow {
  id: string
  messageId: string
  priority: Priority
  method: string
  status: Status
  business: string
  operation: string
  org: Organization
  createdAt: string
  updatedAt: string
  durationMs: number | null
  attempts: number
  maxAttempts: number
  errorCode: string | null
  errorText: string | null
}

const ORG_A: Organization = { name: 'ООО «Ювелирный дом Алмаз»', inn: '7701234567' }
const ORG_B: Organization = { name: 'АО «Северный ломбард»', inn: '7813098812' }
const ORG_C: Organization = { name: 'ООО «Золотой стандарт»', inn: '5024176630' }

export const INITIAL_ROWS: RequestRow[] = [
  {
    id: 'REQ-48231',
    messageId: '9f3a1c7e-52b0-4d1a-b8e4-0c61a7d2f301',
    priority: 'HIGH',
    method: 'registerBatch',
    status: 'FAILED',
    business: 'Партия ДК-2024-001 · алмаз 2.5ct',
    operation: 'Регистрация партии драгоценных камней',
    org: ORG_A,
    createdAt: '2026-11-12T11:20:14Z',
    updatedAt: '2026-11-12T11:27:42Z',
    durationMs: 4200,
    attempts: 3,
    maxAttempts: 5,
    errorCode: 'E4012',
    errorText: 'Несоответствие характеристик камня данным реестра ГИИС (масса, огранка)',
  },
  {
    id: 'REQ-48230',
    messageId: 'b21d84aa-7c19-4e6f-9a03-5e8d1f4c7b92',
    priority: 'NORMAL',
    method: 'transferMovement',
    status: 'SENT',
    business: 'Перемещение ПМ-0457 · золото 585 пр., 124,6 г',
    operation: 'Перемещение между подразделениями',
    org: ORG_B,
    createdAt: '2026-11-12T11:26:50Z',
    updatedAt: '2026-11-12T11:26:53Z',
    durationMs: null,
    attempts: 1,
    maxAttempts: 5,
    errorCode: null,
    errorText: null,
  },
  {
    id: 'REQ-48229',
    messageId: '4c7e90d1-3ab8-47f2-8c15-d9a6e0b3f544',
    priority: 'HIGH',
    method: 'registerSale',
    status: 'SUCCESS',
    business: 'Реализация РЛ-7781 · кольцо с бриллиантом 0.75ct',
    operation: 'Регистрация розничной реализации',
    org: ORG_A,
    createdAt: '2026-11-12T11:24:02Z',
    updatedAt: '2026-11-12T11:24:04Z',
    durationMs: 1850,
    attempts: 1,
    maxAttempts: 5,
    errorCode: null,
    errorText: null,
  },
  {
    id: 'REQ-48228',
    messageId: 'e8052b6f-91c3-4a7d-b2e0-71f4c8a9d615',
    priority: 'NORMAL',
    method: 'getBatchStatus',
    status: 'CHECKING',
    business: 'Партия ДК-2024-002 · изумруд 1.8ct',
    operation: 'Запрос статуса обработки партии',
    org: ORG_C,
    createdAt: '2026-11-12T11:22:31Z',
    updatedAt: '2026-11-12T11:28:05Z',
    durationMs: null,
    attempts: 2,
    maxAttempts: 5,
    errorCode: null,
    errorText: null,
  },
  {
    id: 'REQ-48227',
    messageId: '17ab3d92-e6f4-4c08-95b1-a2d7c0e48f36',
    priority: 'NORMAL',
    method: 'registerBatch',
    status: 'PENDING',
    business: 'Партия ДК-2024-003 · платина 950 пр., 310,2 г',
    operation: 'Регистрация партии драгоценных металлов',
    org: ORG_B,
    createdAt: '2026-11-12T11:28:10Z',
    updatedAt: '2026-11-12T11:28:10Z',
    durationMs: null,
    attempts: 0,
    maxAttempts: 5,
    errorCode: null,
    errorText: null,
  },
  {
    id: 'REQ-48226',
    messageId: 'c35f6e08-2d71-4b9a-8e43-f0a1b7d52c68',
    priority: 'HIGH',
    method: 'writeOffItem',
    status: 'MANUAL_REVIEW',
    business: 'Списание АС-0192 · серебро 925 пр., 1 450 г',
    operation: 'Списание изделий (акт списания)',
    org: ORG_C,
    createdAt: '2026-11-12T10:58:19Z',
    updatedAt: '2026-11-12T11:14:37Z',
    durationMs: 3100,
    attempts: 4,
    maxAttempts: 5,
    errorCode: 'E5003',
    errorText: 'Расхождение массы: в CADAS 1 450 г, в ГИИС 1 432 г',
  },
  {
    id: 'REQ-48225',
    messageId: '6a90d4b3-f815-4e27-a6c9-3b02e7f1d849',
    priority: 'NORMAL',
    method: 'registerBatch',
    status: 'DUPLICATE',
    business: 'Партия ДК-2023-117 · рубин 3.1ct',
    operation: 'Регистрация партии драгоценных камней',
    org: ORG_A,
    createdAt: '2026-11-12T10:41:55Z',
    updatedAt: '2026-11-12T10:42:03Z',
    durationMs: 2300,
    attempts: 1,
    maxAttempts: 5,
    errorCode: 'E2001',
    errorText: 'Запись уже зарегистрирована в ГИИС (исходный messageId 5d1e…a07c)',
  },
  {
    id: 'REQ-48224',
    messageId: 'f12c7a55-8b36-4d90-b4e1-9c60a3d7e218',
    priority: 'HIGH',
    method: 'transferMovement',
    status: 'FAILED',
    business: 'Перемещение ПМ-0455 · золото 750 пр., 58,3 г',
    operation: 'Перемещение между подразделениями',
    org: ORG_B,
    createdAt: '2026-11-12T10:30:00Z',
    updatedAt: '2026-11-12T11:02:18Z',
    durationMs: 30000,
    attempts: 5,
    maxAttempts: 5,
    errorCode: 'TIMEOUT',
    errorText: 'Нет ответа от шлюза ГИИС в течение 30 с',
  },
  {
    id: 'REQ-48223',
    messageId: '08be5c41-d9a2-4f67-81c3-e5f7a0b96d12',
    priority: 'NORMAL',
    method: 'registerSale',
    status: 'SUCCESS',
    business: 'Реализация РЛ-7779 · серьги, золото 585 пр., 12,4 г',
    operation: 'Регистрация розничной реализации',
    org: ORG_C,
    createdAt: '2026-11-12T10:12:44Z',
    updatedAt: '2026-11-12T10:12:46Z',
    durationMs: 1420,
    attempts: 1,
    maxAttempts: 5,
    errorCode: null,
    errorText: null,
  },
  {
    id: 'REQ-48222',
    messageId: 'a4d71f08-5c2e-4b83-9f16-07e3b8c5a290',
    priority: 'HIGH',
    method: 'registerBatch',
    status: 'PENDING',
    business: 'Партия ДК-2024-004 · сапфир 4.0ct',
    operation: 'Регистрация партии драгоценных камней',
    org: ORG_A,
    createdAt: '2026-11-12T11:29:01Z',
    updatedAt: '2026-11-12T11:29:01Z',
    durationMs: null,
    attempts: 0,
    maxAttempts: 5,
    errorCode: null,
    errorText: null,
  },
]

const MSK_OFFSET_MS = 3 * 60 * 60 * 1000
const pad = (n: number) => String(n).padStart(2, '0')

function toMsk(iso: string | number) {
  return new Date((typeof iso === 'number' ? iso : new Date(iso).getTime()) + MSK_OFFSET_MS)
}

export function formatDateTime(iso: string | number): string {
  const d = toMsk(iso)
  return `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${d.getUTCFullYear()} ${pad(
    d.getUTCHours(),
  )}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

export function formatTime(iso: string | number): string {
  const d = toMsk(iso)
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

export function formatDuration(ms: number | null): string {
  if (ms === null) return '—'
  if (ms >= 1000) return `${(ms / 1000).toFixed(1).replace('.', ',')} с`
  return `${ms} мс`
}

export interface AttemptRecord {
  n: number
  time: string
  outcome: Status
  detail: string
}

const OUTCOME_DETAIL: Record<Status, string> = {
  PENDING: 'Поставлен в очередь',
  SENT: 'Запрос передан в шлюз ГИИС, ожидается ответ',
  CHECKING: 'Опрос статуса обработки в ГИИС',
  SUCCESS: 'ГИИС подтвердил приём',
  FAILED: 'Запрос отклонён',
  DUPLICATE: 'ГИИС вернул признак дубликата',
  MANUAL_REVIEW: 'Передан на ручной разбор',
}

export function buildHistory(r: RequestRow): AttemptRecord[] {
  const start = new Date(r.createdAt).getTime()
  const items: AttemptRecord[] = []
  for (let i = 1; i <= r.attempts; i++) {
    const last = i === r.attempts
    const time = last ? new Date(r.updatedAt).getTime() : start + (i - 1) * 150_000
    items.push({
      n: i,
      time: formatDateTime(time),
      outcome: last ? r.status : 'FAILED',
      detail: last
        ? r.errorCode
          ? `${r.errorCode} · ${r.errorText}`
          : OUTCOME_DETAIL[r.status]
        : 'TIMEOUT · нет ответа от шлюза ГИИС, назначена повторная отправка',
    })
  }
  return items
}

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function buildXml(r: RequestRow): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Envelope xmlns="urn:giis:dmdk:v2">
  <Header>
    <MessageId>${r.messageId}</MessageId>
    <Method>${r.method}</Method>
    <Priority>${r.priority}</Priority>
    <Sender inn="${r.org.inn}">${escapeXml(r.org.name)}</Sender>
    <CreatedAt>${r.createdAt}</CreatedAt>
  </Header>
  <Body>
    <Operation>${escapeXml(r.operation)}</Operation>
    <Subject>${escapeXml(r.business)}</Subject>
  </Body>
</Envelope>`
}
