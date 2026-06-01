import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Анастасия Мясникова — Продуктовый UI/UX Дизайнер',
  description:
    'Портфолио Анастасии Мясниковой. Проектирую цифровые продукты которые решают бизнес-задачи. UI/UX дизайн, дизайн-системы, прототипирование.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-primary antialiased`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
