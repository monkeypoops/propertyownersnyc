import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PropertyOwnersNYC — Verified Small Landlord Rentals',
  description: 'Find your next home from a verified NYC small landlord. No broker fees, no scams. Apartments, ADUs, legal basements, and voucher-friendly listings.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}