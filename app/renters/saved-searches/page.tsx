import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { SAVED_SEARCHES } from '@/lib/data/tenant'
import { filtersToParams } from '@/lib/search'

export const metadata = { title: 'Saved Searches — PropertyOwnersNYC' }

export default function SavedSearchesPage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Saved searches"
          description="Get alerts when new listings match your criteria."
          backHref="/search"
          backLabel="Back to search"
        />
        <div className="space-y-3">
          {SAVED_SEARCHES.map((search) => (
            <div key={search.id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-gray-900">{search.name}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {search.matchCount} matching listings · Alerts: {search.alertFrequency}
                </p>
              </div>
              <Link
                href={`/search?${filtersToParams(search.filters).toString()}`}
                className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold text-center hover:bg-gray-800 transition-colors shrink-0"
              >
                View results
              </Link>
            </div>
          ))}
        </div>
        <button className="mt-6 w-full py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
          + Save current search
        </button>
      </div>
    </PageShell>
  )
}
