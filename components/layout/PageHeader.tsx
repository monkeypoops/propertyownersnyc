import Link from 'next/link'

interface PageHeaderProps {
  title: string
  description?: string
  backHref?: string
  backLabel?: string
}

export function PageHeader({ title, description, backHref, backLabel = 'Back' }: PageHeaderProps) {
  return (
    <div className="mb-6 sm:mb-8">
      {backHref && (
        <Link href={backHref} className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-3">
          ← {backLabel}
        </Link>
      )}
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
      {description && <p className="mt-2 text-gray-500 text-sm sm:text-base max-w-2xl">{description}</p>}
    </div>
  )
}
