export type UserRole = 'tenant' | 'landlord' | 'admin'

export interface User {
  id: string
  email: string
  role: UserRole
  full_name: string
  phone?: string
  created_at: string
}

export interface LandlordVerification {
  id: string
  user_id: string
  acris_verified: boolean
  acris_block: string
  acris_lot: string
  id_verified: boolean
  id_verified_at?: string
  status: 'pending' | 'verified' | 'rejected'
}

export interface Property {
  id: string
  landlord_id: string
  address: string
  borough: string
  neighborhood: string
  unit_number?: string
  property_type: 'whole_unit' | 'room' | 'garden_apt' | 'basement' | 'adu'
  bedrooms: number
  bathrooms: number
  square_feet?: number
  rent: number
  description: string
  amenities: string[]
  accepts_vouchers: boolean
  voucher_types: string[]
  images: string[]
  status: 'active' | 'pending' | 'rented' | 'inactive'
  created_at: string
}

export interface Listing extends Property {
  landlord: {
    id: string
    full_name: string
    verified_since: string
    response_rate: number
    properties_count: number
  }
}

export interface Application {
  id: string
  property_id: string
  tenant_id: string
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'withdrawn'
  credit_score?: number
  annual_income?: number
  employment_status?: string
  references: string[]
  documents: string[]
  message?: string
  created_at: string
}

export interface MaintenanceRequest {
  id: string
  property_id: string
  tenant_id: string
  landlord_id: string
  category: 'plumbing' | 'heat' | 'electrical' | 'appliance' | 'structural' | 'other'
  description: string
  photos: string[]
  urgency: 'low' | 'medium' | 'high' | 'emergency'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  landlord_notes?: string
  resolved_at?: string
  created_at: string
}