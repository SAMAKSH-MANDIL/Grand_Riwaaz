import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Elegant Events - Premium Wedding & Event Management',
  description: 'Transform your special day into an unforgettable celebration with our premium event management services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
