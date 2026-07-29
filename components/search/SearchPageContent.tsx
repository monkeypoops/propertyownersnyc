'use client'

import { useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FilterSidebar } from '@/components/ui/FilterSidebar'
import { ListingCard } from '@/components/ui/ListingCard'
import { SearchBar } from '@/components/ui/SearchBar'
import { CATEGORY_TABS, filtersFromParams, filtersToParams, searchListings } from '@/lib/search'
import type { SearchFilters, SortOption } from '@/types/listing'

export function SearchPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const filters = useMemo(() => {
    const params: Record<string, string> = {}
    searchParams.forEach((value, key) => {
      params[key] = value
    })
    return filtersFromParams(params)
  }, [searchParams])

  const results = useMemo(() => searchListings(filters), [filters])

  const updateFilters = useCallback(
    (next: SearchFilters) => {
      const params = filtersToParams(next)
      router.push(`/search?${params.toString()}`)
    },
    [router]
  )

  const setCategory = (category: SearchFilters['category']) => {
    updateFilters({ ...filters, category })
  }

  const setSort = (sort: SortOption) => {
    updateFilters({ ...filters, sort })
  }

  return (
    <>
      <div className="text-center pt-6 sm:pt-8 pb-2 px-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Search verified listings</h1>
        <p className="mt-2 text-gray-500 text-sm sm:text-base">No broker fees · Verified small landlords only</p>
      </div>

      <SearchBar defaultQ={filters.q ?? ''} defaultMaxRent={filters.maxRent ? String(filters.maxRent) : ''} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="flex flex-wrap gap-2 mb-5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setCategory(tab.value)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                (filters.category ?? 'all') === tab.value
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-100 text-gray-500 hover:border-gray-900 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 lg:gap-8">
          <FilterSidebar filters={filters} onChange={updateFilters} />

          <div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">
              <span className="text-sm text-gray-500">
                {results.length} verified listing{results.length !== 1 ? 's' : ''}
                {filters.q ? ` in "${filters.q}"` : ''}
              </span>
              <select
                value={filters.sort ?? 'recommended'}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="w-full sm:w-auto px-3.5 py-2 rounded-lg border border-gray-100 text-sm bg-white"
              >
                <option value="recommended">Recommended</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {results.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="font-semibold text-gray-900">No listings match your search</h3>
                <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or search a different neighborhood.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {results.map((listing) => (
                  <ListingCard key={listing.id} {...listing} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
