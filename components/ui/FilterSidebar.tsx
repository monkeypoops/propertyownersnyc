'use client'

import type { SearchFilters } from '@/types/listing'

const AMENITIES = ['Dishwasher', 'Washer', 'Dryer', 'Laundry in Bldg', 'AC', 'Outdoor', 'Parking', 'Elevator']
const BEDROOMS = ['Any', 'Studio', '1', '2', '3+']
const BATHROOMS = ['Any', '1', '1.5+', '2+']
const PROPERTY_TYPES = ['Whole Unit', 'Room', 'Garden Apt', 'ADU']
const VOUCHER_TYPES = ['Accepts Vouchers', 'CityFHEPS', 'Section 8']

interface FilterSidebarProps {
  filters?: SearchFilters
  onChange?: (filters: SearchFilters) => void
}

export function FilterSidebar({ filters = {}, onChange }: FilterSidebarProps) {
  const bedrooms = filters.bedrooms ?? []
  const bathrooms = filters.bathrooms ?? []
  const amenities = filters.amenities ?? []
  const vouchers = filters.vouchers ?? []
  const propertyTypes = filters.propertyTypes ?? []

  const update = (patch: Partial<SearchFilters>) => {
    onChange?.({ ...filters, ...patch })
  }

  const toggleChip = (group: keyof SearchFilters, value: string) => {
    const current = (filters[group] as string[] | undefined) ?? []
    let next: string[]
    if (value === 'Any') {
      next = ['Any']
    } else {
      const withoutAny = current.filter((v) => v !== 'Any')
      next = withoutAny.includes(value)
        ? withoutAny.filter((v) => v !== value)
        : [...withoutAny, value]
    }
    update({ [group]: next.length ? next : undefined })
  }

  const isActive = (group: keyof SearchFilters, value: string) => {
    const arr = (filters[group] as string[] | undefined) ?? []
    return arr.includes(value)
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5">
        <h3 className="font-semibold text-base mb-4">Filters</h3>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-900 mb-2">Price Range</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minRent ?? ''}
              onChange={(e) => update({ minRent: e.target.value ? parseInt(e.target.value, 10) : undefined })}
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-gray-300"
            />
            <span className="text-gray-400 text-sm">—</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxRent ?? ''}
              onChange={(e) => update({ maxRent: e.target.value ? parseInt(e.target.value, 10) : undefined })}
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-gray-300"
            />
          </div>
        </div>

        <FilterGroup label="Bedrooms" options={BEDROOMS} group="bedrooms" isActive={isActive} toggleChip={toggleChip} />
        <FilterGroup label="Bathrooms" options={BATHROOMS} group="bathrooms" isActive={isActive} toggleChip={toggleChip} />
        <FilterGroup label="Property Type" options={PROPERTY_TYPES} group="propertyTypes" isActive={isActive} toggleChip={toggleChip} />
        <FilterGroup label="Amenities" options={AMENITIES} group="amenities" isActive={isActive} toggleChip={toggleChip} />
        <FilterGroup label="Housing Programs" options={VOUCHER_TYPES} group="vouchers" isActive={isActive} toggleChip={toggleChip} />

        {onChange && (
          <button
            onClick={() => onChange({ q: filters.q, category: filters.category, sort: filters.sort })}
            className="w-full mt-2 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  )
}

function FilterGroup({
  label,
  options,
  group,
  isActive,
  toggleChip,
}: {
  label: string
  options: string[]
  group: keyof SearchFilters
  isActive: (group: keyof SearchFilters, value: string) => boolean
  toggleChip: (group: keyof SearchFilters, value: string) => void
}) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-semibold text-gray-900 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => toggleChip(group, opt)}
            className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              isActive(group, opt)
                ? 'bg-gray-900 text-white'
                : 'bg-gray-50 border border-gray-100 text-gray-900 hover:border-gray-900'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}
