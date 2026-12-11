const base =
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border px-3 h-8 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50'

export const btn = `${base} border-input bg-card text-foreground hover:bg-accent`
export const btnPrimary = `${base} border-primary bg-primary text-primary-foreground hover:bg-primary/90`
export const btnDanger = `${base} border-destructive bg-card text-destructive hover:bg-destructive-soft`

export const field =
  'h-8 rounded-sm border border-input bg-card px-2.5 text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-primary'

export const iconBtn =
  'inline-flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent'
