'use client'

import { useState } from 'react'

export function SearchBar() {
  const [location, setLocation] = useState('')
  const [maxRent, setMaxRent] = useState('')

  return (
    <div className="max-w-2xl mx-auto my-8">
      <div className="flex items-center bg-white border border-gray-200 rounded-full shadow-card-lg p-1">
        <div className="flex-[2] px-6 py-3 hover:bg-gray-50 rounded-full cursor-pointer transition-colors">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-900">Where</div>
          <input
            type="text"
            placeholder="Search neighborhoods in NYC"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-500 placeholder-gray-400 outline-none mt-0.5"
          />
        </div>
        <div className="w-px h-8 bg-gray-100" />
        <div className="flex-1 px-6 py-3 hover:bg-gray-50 rounded-full cursor-pointer transition-colors">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-900">Max Rent</div>
          <input
            type="text"
            placeholder="Any price"
            value={maxRent}
            onChange={(e) => setMaxRent(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-500 placeholder-gray-400 outline-none mt-0.5"
          />
        </div>
        <button className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent-hover transition-colors mr-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </div>
  )
}