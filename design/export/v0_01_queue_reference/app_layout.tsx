import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Очередь запросов — Сервис интеграции ГИИС ДМДК',
  description: 'Все исходящие запросы в ГИИС ДМДК: статусы, ошибки и повторные задания для техподдержки.',
}

export const viewport: Viewport = {
  themeColor: '#1e2a3a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="bg-background">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
