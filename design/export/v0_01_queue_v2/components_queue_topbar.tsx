import { LogoIcon, UserIcon } from './icons'

export const ROLES = ['Техподдержка', 'Админ', 'Руководитель'] as const
export type Role = (typeof ROLES)[number]

export function Topbar({ role, onRoleChange }: { role: Role; onRoleChange: (r: Role) => void }) {
  return (
    <header className="flex h-[52px] shrink-0 items-center justify-between gap-4 bg-topbar px-5 text-topbar-foreground">
      <div className="flex min-w-0 items-center gap-3">
        <LogoIcon width={22} height={22} className="shrink-0 text-primary" />
        <span className="truncate text-[15px] font-semibold tracking-tight">
          Интеграция с ГИИС ДМДК
        </span>
        <span className="hidden border-l border-white/20 pl-3 text-[13px] text-topbar-foreground/70 md:inline">
          Учёт драгоценных металлов и камней
        </span>
      </div>

      <div className="flex items-center gap-5">
        <div
          role="radiogroup"
          aria-label="Роль пользователя"
          className="flex rounded-sm bg-white/10 p-0.5"
        >
          {ROLES.map((r) => {
            const active = r === role
            return (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onRoleChange(r)}
                className={`rounded-sm px-3 py-1 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                  active
                    ? 'bg-primary font-medium text-primary-foreground'
                    : 'text-topbar-foreground/80 hover:bg-white/10 hover:text-topbar-foreground'
                }`}
              >
                {r}
              </button>
            )
          })}
        </div>
        <div className="hidden items-center gap-2 text-[13px] text-topbar-foreground/80 sm:flex">
          <UserIcon />
          <span>i.sokolov@almaz-group.ru</span>
        </div>
      </div>
    </header>
  )
}
