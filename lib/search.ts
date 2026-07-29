import type { ListingDisplay, SearchFilters, SortOption } from '@/types/listing'
import { LISTINGS } from '@/lib/data/listings'

function matchesBedrooms(listing: ListingDisplay, filters: string[]): boolean {
  if (!filters.length || filters.includes('Any')) return true
  return filters.some((b) => {
    if (b === 'Studio') return listing.bedrooms === 0
    if (b === '3+') return listing.bedrooms >= 3
    return listing.bedrooms === parseInt(b, 10)
  })
}

function matchesBathrooms(listing: ListingDisplay, filters: string[]): boolean {
  if (!filters.length || filters.includes('Any')) return true
  return filters.some((b) => {
    if (b === '1') return listing.bathrooms === 1
    if (b === '1.5+') return listing.bathrooms >= 1.5
    if (b === '2+') return listing.bathrooms >= 2
    return true
  })
}

function matchesAmenities(listing: ListingDisplay, filters: string[]): boolean {
  if (!filters.length) return true
  const normalized = listing.amenities.map((a) => a.toLowerCase())
  return filters.every((f) => {
    const key = f.toLowerCase()
    if (key === 'laundry in bldg') return normalized.some((a) => a.includes('laundry'))
    if (key === 'outdoor') return normalized.some((a) => a.includes('outdoor') || a.includes('backyard'))
    return normalized.some((a) => a.includes(key))
  })
}

function matchesVouchers(listing: ListingDisplay, filters: string[]): boolean {
  if (!filters.length) return true
  return filters.some((v) => {
    if (v === 'Accepts Vouchers') return listing.acceptsVouchers
    return listing.voucherTypes.includes(v)
  })
}

function matchesPropertyType(listing: ListingDisplay, filters: string[]): boolean {
  if (!filters.length) return true
  const map: Record<string, string> = {
    'Whole Unit': 'whole_unit',
    Room: 'room',
    'Garden Apt': 'garden_apt',
    ADU: 'adu',
  }
  return filters.some((f) => listing.propertyType === map[f])
}

function matchesCategory(listing: ListingDisplay, category?: string): boolean {
  if (!category || category === 'all') return true
  const map: Record<string, string> = {
    apartments: 'apartments',
    basements: 'basements',
    adus: 'adus',
    vouchers: 'vouchers',
  }
  const key = map[category]
  return key ? listing.category.includes(key as ListingDisplay['category'][number]) : true
}

export function searchListings(filters: SearchFilters): ListingDisplay[] {
  let results = LISTINGS.filter((listing) => {
    if (filters.q) {
      const q = filters.q.toLowerCase()
      const haystack = `${listing.neighborhood} ${listing.borough} ${listing.address}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }
    if (filters.minRent != null && listing.rent < filters.minRent) return false
    if (filters.maxRent != null && listing.rent > filters.maxRent) return false
    if (filters.bedrooms?.length && !matchesBedrooms(listing, filters.bedrooms)) return false
    if (filters.bathrooms?.length && !matchesBathrooms(listing, filters.bathrooms)) return false
    if (filters.amenities?.length && !matchesAmenities(listing, filters.amenities)) return false
    if (filters.vouchers?.length && !matchesVouchers(listing, filters.vouchers)) return false
    if (filters.propertyTypes?.length && !matchesPropertyType(listing, filters.propertyTypes)) return false
    if (!matchesCategory(listing, filters.category)) return false
    return true
  })

  results = sortListings(results, filters.sort ?? 'recommended')
  return results
}

export function sortListings(listings: ListingDisplay[], sort: SortOption): ListingDisplay[] {
  const copy = [...listings]
  switch (sort) {
    case 'price_asc':
      return copy.sort((a, b) => a.rent - b.rent)
    case 'price_desc':
      return copy.sort((a, b) => b.rent - a.rent)
    case 'newest':
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    default:
      return copy
  }
}

export function filtersFromParams(params: Record<string, string | string[] | undefined>): SearchFilters {
  const get = (key: string) => {
    const val = params[key]
    return typeof val === 'string' ? val : undefined
  }
  const getArray = (key: string) => {
    const val = params[key]
    if (!val) return undefined
    return typeof val === 'string' ? val.split(',').filter(Boolean) : val
  }

  return {
    q: get('q'),
    minRent: get('minRent') ? parseInt(get('minRent')!, 10) : undefined,
    maxRent: get('maxRent') ? parseInt(get('maxRent')!, 10) : undefined,
    bedrooms: getArray('bedrooms'),
    bathrooms: getArray('bathrooms'),
    propertyTypes: getArray('propertyTypes'),
    amenities: getArray('amenities'),
    vouchers: getArray('vouchers'),
    category: get('category') as SearchFilters['category'],
    sort: (get('sort') as SortOption) || 'recommended',
  }
}

export function filtersToParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.q) params.set('q', filters.q)
  if (filters.minRent != null) params.set('minRent', String(filters.minRent))
  if (filters.maxRent != null) params.set('maxRent', String(filters.maxRent))
  if (filters.bedrooms?.length) params.set('bedrooms', filters.bedrooms.join(','))
  if (filters.bathrooms?.length) params.set('bathrooms', filters.bathrooms.join(','))
  if (filters.propertyTypes?.length) params.set('propertyTypes', filters.propertyTypes.join(','))
  if (filters.amenities?.length) params.set('amenities', filters.amenities.join(','))
  if (filters.vouchers?.length) params.set('vouchers', filters.vouchers.join(','))
  if (filters.category && filters.category !== 'all') params.set('category', filters.category)
  if (filters.sort && filters.sort !== 'recommended') params.set('sort', filters.sort)
  return params
}

export const CATEGORY_TABS: { label: string; value: SearchFilters['category'] }[] = [
  { label: 'All Homes', value: 'all' },
  { label: 'Apartments', value: 'apartments' },
  { label: 'Legal Basements', value: 'basements' },
  { label: 'ADUs & Cottages', value: 'adus' },
  { label: 'Accepts Vouchers', value: 'vouchers' },
]
