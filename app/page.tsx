'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PageShell } from '@/components/layout/PageShell'
import { SearchBar } from '@/components/ui/SearchBar'
import { ListingCard } from '@/components/ui/ListingCard'
import { LISTINGS } from '@/lib/data/listings'
import { CATEGORY_TABS, filtersToParams } from '@/lib/search'

export default function HomePage() {
  const router = useRouter()
  const featured = LISTINGS.slice(0, 6)

  return (
    <PageShell>
      <div className="text-center pt-8 sm:pt-12 pb-4 sm:pb-6 px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 leading-tight">
          Find your next home from a verified NYC landlord
        </h1>
        <p className="mt-3 text-base sm:text-lg text-gray-500 max-w-xl mx-auto">
          No broker fees. No scams. Just real small landlords with verified properties.
        </p>
      </div>

      <SearchBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap gap-2 mb-5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                const params = filtersToParams({ category: tab.value })
                router.push(`/search?${params.toString()}`)
              }}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                tab.value === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-100 text-gray-500 hover:border-gray-900 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-info-bg border border-info/15 rounded-xl p-4 mb-6 flex items-start gap-3.5">
          <span className="text-xl shrink-0">🏠</span>
          <div>
            <h4 className="font-semibold text-sm">ADUs & Legal Basements Now Welcome</h4>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              Following NYC&apos;s Local Laws 126/127, we support listings for legal ADUs, backyard cottages, and basement apartments with proper ATR certification or Certificate of Occupancy.{' '}
              <Link href="/landlord/adu-guide" className="text-info font-semibold hover:underline">Learn about compliance requirements →</Link>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">
          <span className="text-sm text-gray-500">{LISTINGS.length} verified listings available</span>
          <Link href="/search" className="text-sm font-semibold text-accent hover:underline">
            View all listings →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-12">
          {featured.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </div>
    </PageShell>
  )
}
