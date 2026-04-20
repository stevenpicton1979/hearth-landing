import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Hearth — Household finances, finally together',
  description: 'Hearth connects all your Australian bank accounts and gives you and your partner a shared view of your money — spending, savings, subscriptions, and net worth.',
  openGraph: {
    title: 'Hearth — Household finances, finally together',
    description: 'The Australian finance app built for households. See all your accounts, subscriptions, and spending in one place — together.',
    type: 'website',
    url: 'https://hearth.money',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hearth — Household finances, finally together',
    description: 'The Australian finance app built for households.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
