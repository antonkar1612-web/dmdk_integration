import { AlertIcon, CheckIcon, CloseIcon, InfoIcon } from './icons'

export interface Toast {
  id: number
  kind: 'success' | 'info' | 'warning'
  text: string
}

const STYLE = {
  success: { bar: 'border-st-success', icon: 'text-st-success', Icon: CheckIcon },
  info: { bar: 'border-primary', icon: 'text-primary', Icon: InfoIcon },
  warning: { bar: 'border-st-checking', icon: 'text-st-checking', Icon: AlertIcon },
} as const

export function Toasts({ items, onDismiss }: { items: Toast[]; onDismiss: (id: number) => void }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[360px] max-w-[calc(100vw-2rem)] flex-col gap-2"
    >
      {items.map((t) => {
        const s = STYLE[t.kind]
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-2.5 rounded-sm border border-l-4 border-border bg-card px-3 py-2.5 shadow-md ${s.bar}`}
          >
            <s.Icon className={`mt-0.5 shrink-0 ${s.icon}`} />
            <p className="flex-1 text-[13px] leading-5">{t.text}</p>
            <button
              type="button"
              aria-label="Закрыть уведомление"
              onClick={() => onDismiss(t.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <CloseIcon width={14} height={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
