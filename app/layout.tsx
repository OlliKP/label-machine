import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Premium DnB Labels',
  description: 'Filter, search and batch-email record labels',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body>
        {children}
      </body>
    </html>
  )
}
