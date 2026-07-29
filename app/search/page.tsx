import { Suspense } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { SearchPageContent } from '@/components/search/SearchPageContent'

export const metadata = {
  title: 'Search Listings — PropertyOwnersNYC',
  description: 'Browse verified rental listings from NYC small landlords.',
}

export default function SearchPage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="text-center py-20 text-gray-500">Loading search...</div>}>
        <SearchPageContent />
      </Suspense>
    </PageShell>
  )
}
