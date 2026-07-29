import { Navbar } from '@/components/ui/Navbar'

interface PageShellProps {
  children: React.ReactNode
  className?: string
}

export function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <main className={`min-h-screen bg-white ${className}`}>
      <Navbar />
      {children}
    </main>
  )
}
