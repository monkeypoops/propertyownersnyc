export type ListingBadgeVariant = 'verified' | 'adu' | 'basement'

export type ListingCategory = 'all' | 'apartments' | 'basements' | 'adus' | 'vouchers'

export type PropertyTypeFilter = 'whole_unit' | 'room' | 'garden_apt' | 'basement' | 'adu'

export type SortOption = 'recommended' | 'price_asc' | 'price_desc' | 'newest'

export interface ListingDisplay {
  id: string
  neighborhood: string
  borough: string
  address: string
  unitType: string
  propertyType: PropertyTypeFilter
  category: ListingCategory[]
  bedrooms: number
  bathrooms: number
  sqft: number
  rent: number
  amenities: string[]
  imageCount: number
  badge?: { text: string; variant: ListingBadgeVariant }
  landlord: {
    id: string
    initials: string
    name: string
    meta: string
    verifiedSince: string
    responseRate: number
    propertiesCount: number
  }
  priceNote?: string
  description: string
  acceptsVouchers: boolean
  voucherTypes: string[]
  createdAt: string
}

export interface SearchFilters {
  q?: string
  minRent?: number
  maxRent?: number
  bedrooms?: string[]
  bathrooms?: string[]
  propertyTypes?: string[]
  amenities?: string[]
  vouchers?: string[]
  category?: ListingCategory
  sort?: SortOption
}

export interface SavedSearch {
  id: string
  name: string
  filters: SearchFilters
  alertFrequency: 'instant' | 'daily' | 'weekly'
  matchCount: number
  createdAt: string
}

export interface TenantApplication {
  id: string
  listingId: string
  listingTitle: string
  listingAddress: string
  rent: number
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'withdrawn'
  submittedAt: string
  landlordName: string
}

export interface RentPayment {
  id: string
  property: string
  amount: number
  dueDate: string
  status: 'due' | 'paid' | 'overdue'
  landlordName: string
}

export interface MaintenanceTicket {
  id: string
  property: string
  category: string
  description: string
  urgency: 'low' | 'medium' | 'high' | 'emergency'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  createdAt: string
  role: 'tenant' | 'landlord'
}

export interface LandlordListing {
  id: string
  address: string
  neighborhood: string
  rent: number
  status: 'active' | 'pending' | 'rented' | 'inactive'
  views: number
  applications: number
}

export interface LandlordApplication {
  id: string
  applicantName: string
  listingAddress: string
  income: number
  creditScore: number
  status: 'pending' | 'under_review' | 'approved' | 'rejected'
  submittedAt: string
}
