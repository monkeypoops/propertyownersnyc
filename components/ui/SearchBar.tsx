'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { filtersToParams } from '@/lib/search'
import type { SearchFilters } from '@/types/listing'

interface SearchBarProps {
  defaultQ?: string
  defaultMaxRent?: string
  action?: string
}

export function SearchBar({ defaultQ = '', defaultMaxRent = '', action = '/search' }: SearchBarProps) {
  const router = useRouter()
  const [location, setLocation] = useState(defaultQ)
  const [maxRent, setMaxRent] = useState(defaultMaxRent)

  const handleSearch = () => {
    const filters: SearchFilters = {}
    if (location.trim()) filters.q = location.trim()
    if (maxRent.trim()) filters.maxRent = parseInt(maxRent.replace(/[^0-9]/g, ''), 10)
    const params = filtersToParams(filters)
    router.push(`${action}?${params.toString()}`)
  }

  return (
    <div className="max-w-2xl mx-auto my-6 sm:my-8 px-4 sm:px-0">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSearch()
        }}
        className="flex flex-col sm:flex-row sm:items-center bg-white border border-gray-200 rounded-2xl sm:rounded-full shadow-card-lg p-2 sm:p-1 gap-2 sm:gap-0"
      >
        <div className="flex-[2] px-4 sm:px-6 py-2 sm:py-3 hover:bg-gray-50 rounded-xl sm:rounded-full transition-colors">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-900">Where</div>
          <input
            type="text"
            placeholder="Search neighborhoods in NYC"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-500 placeholder-gray-400 outline-none mt-0.5"
          />
        </div>
        <div className="hidden sm:block w-px h-8 bg-gray-100" />
        <div className="flex-1 px-4 sm:px-6 py-2 sm:py-3 hover:bg-gray-50 rounded-xl sm:rounded-full transition-colors">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-900">Max Rent</div>
          <input
            type="text"
            placeholder="Any price"
            value={maxRent}
            onChange={(e) => setMaxRent(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-500 placeholder-gray-400 outline-none mt-0.5"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-12 h-11 sm:h-12 rounded-xl sm:rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent-hover transition-colors sm:mr-1 gap-2 sm:gap-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="sm:hidden font-semibold text-sm">Search</span>
        </button>
      </form>
    </div>
  )
}
