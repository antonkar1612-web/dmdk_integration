import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Очередь запросов — ГИИС ДМДК',
  description:
    'Служебный экран техподдержки: исходящие запросы в ГИИС ДМДК, статусы, ошибки и повторные отправки.',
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
