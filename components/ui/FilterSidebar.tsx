'use client'

import { useState } from 'react'

const AMENITIES = [
  'Dishwasher',
  'Washer',
  'Dryer',
  'Laundry in Bldg',
  'AC',
  'Outdoor',
  'Parking',
  'Elevator',
]

const BEDROOMS = ['Any', 'Studio', '1', '2', '3+']
const BATHROOMS = ['Any', '1', '1.5+', '2+']
const PROPERTY_TYPES = ['Whole Unit', 'Room', 'Garden Apt', 'ADU']
const VOUCHER_TYPES = ['Accepts Vouchers', 'CityFHEPS', 'Section 8']
const LANDLORD_TYPES = ['Small (1-4 units)', 'Local (5-20)']

export function FilterSidebar() {
  const [activeChips, setActiveChips] = useState<Record<string, string[]>>({
    bedrooms: ['Any', '1'],
    amenities: ['Washer', 'Laundry in Bldg'],
  })

  const toggleChip = (group: string, value: string) => {
    setActiveChips(prev => {
      const current = prev[group] || []
      if (value === 'Any') return { ...prev, [group]: ['Any'] }
      const withoutAny = current.filter(v => v !== 'Any')
      if (withoutAny.includes(value)) {
        return { ...prev, [group]: withoutAny.filter(v => v !== value) }
      }
      return { ...prev, [group]: [...withoutAny, value] }
    })
  }

  const isActive = (group: string, value: string) => {
    return (activeChips[group] || []).includes(value)
  }

  return (
    <div className="space-y-4">
      {/* Price Range */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5">
        <h3 className="font-semibold text-base mb-4">Filters</h3>
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Price Range</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              defaultValue="$1,500"
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-gray-300"
            />
            <span className="text-gray-400 text-sm">—</span>
            <input
              type="text"
              defaultValue="$3,500"
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-gray-300"
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Bedrooms</label>
          <div className="flex flex-wrap gap-2">
            {BEDROOMS.map(b => (
              <button
                key={b}
                onClick={() => toggleChip('bedrooms', b)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive('bedrooms', b)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Bathrooms */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Bathrooms</label>
          <div className="flex flex-wrap gap-2">
            {BATHROOMS.map(b => (
              <button
                key={b}
                onClick={() => toggleChip('bathrooms', b)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive('bathrooms', b)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Property Type */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Property Type</label>
          <div className="flex flex-wrap gap-2">
            {PROPERTY_TYPES.map(t => (
              <button
                key={t}
                onClick={() => toggleChip('propertyType', t)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive('propertyType', t)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-2 relative">
            <span className="text-info text-xs font-medium border-b border-dotted border-info cursor-help">
              What's a garden apartment?
            </span>
            {/* Tooltip would go here */}
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Amenities</label>
          <div className="flex flex-wrap gap-2">
            {AMENITIES.map(a => (
              <button
                key={a}
                onClick={() => toggleChip('amenities', a)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive('amenities', a)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Housing Programs */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Housing Programs</label>
          <div className="flex flex-wrap gap-2">
            {VOUCHER_TYPES.map(v => (
              <button
                key={v}
                onClick={() => toggleChip('vouchers', v)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive('vouchers', v)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Landlord Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">Landlord Type</label>
          <div className="flex flex-wrap gap-2">
            {LANDLORD_TYPES.map(l => (
              <button
                key={l}
                onClick={() => toggleChip('landlordType', l)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive('landlordType', l)
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}