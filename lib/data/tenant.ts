import type {
  LandlordApplication,
  LandlordListing,
  MaintenanceTicket,
  RentPayment,
  SavedSearch,
  TenantApplication,
} from '@/types/listing'

export const SAVED_SEARCHES: SavedSearch[] = [
  {
    id: 'ss-1',
    name: 'Queens 1BR under $2,500',
    filters: { q: 'Queens', maxRent: 2500, bedrooms: ['1'] },
    alertFrequency: 'daily',
    matchCount: 4,
    createdAt: '2026-02-01',
  },
  {
    id: 'ss-2',
    name: 'Brooklyn voucher-friendly',
    filters: { q: 'Brooklyn', vouchers: ['Accepts Vouchers'] },
    alertFrequency: 'instant',
    matchCount: 2,
    createdAt: '2026-01-15',
  },
  {
    id: 'ss-3',
    name: 'Legal basements anywhere',
    filters: { category: 'basements' },
    alertFrequency: 'weekly',
    matchCount: 2,
    createdAt: '2026-03-01',
  },
]

export const TENANT_APPLICATIONS: TenantApplication[] = [
  {
    id: 'app-1',
    listingId: '1',
    listingTitle: 'Astoria, Queens',
    listingAddress: '31-14 30th Ave · 2nd Floor',
    rent: 2450,
    status: 'under_review',
    submittedAt: '2026-03-20',
    landlordName: 'Maria G.',
  },
  {
    id: 'app-2',
    listingId: '3',
    listingTitle: 'Washington Heights, Manhattan',
    listingAddress: '187 Pinehurst Ave · Garden Level',
    rent: 2100,
    status: 'pending',
    submittedAt: '2026-03-22',
    landlordName: 'Rosa L.',
  },
  {
    id: 'app-3',
    listingId: '7',
    listingTitle: 'Harlem, Manhattan',
    listingAddress: '218 W 135th St · 4th Floor Walk-up',
    rent: 2400,
    status: 'approved',
    submittedAt: '2026-02-10',
    landlordName: 'Angela B.',
  },
]

export const RENT_PAYMENTS: RentPayment[] = [
  {
    id: 'pay-1',
    property: '218 W 135th St · Harlem',
    amount: 2400,
    dueDate: '2026-04-01',
    status: 'due',
    landlordName: 'Angela B.',
  },
  {
    id: 'pay-2',
    property: '218 W 135th St · Harlem',
    amount: 2400,
    dueDate: '2026-03-01',
    status: 'paid',
    landlordName: 'Angela B.',
  },
]

export const TENANT_MAINTENANCE: MaintenanceTicket[] = [
  {
    id: 'mnt-1',
    property: '218 W 135th St · Harlem',
    category: 'Plumbing',
    description: 'Kitchen sink draining slowly',
    urgency: 'medium',
    status: 'in_progress',
    createdAt: '2026-03-18',
    role: 'tenant',
  },
  {
    id: 'mnt-2',
    property: '218 W 135th St · Harlem',
    category: 'Heat',
    description: 'Radiator in bedroom not heating evenly',
    urgency: 'high',
    status: 'open',
    createdAt: '2026-03-21',
    role: 'tenant',
  },
]

export const LANDLORD_LISTINGS: LandlordListing[] = [
  { id: '1', address: '31-14 30th Ave', neighborhood: 'Astoria, Queens', rent: 2450, status: 'active', views: 342, applications: 8 },
  { id: '8', address: '108-22 72nd Rd', neighborhood: 'Forest Hills, Queens', rent: 2300, status: 'active', views: 156, applications: 3 },
  { id: '12', address: '507 W 207th St', neighborhood: 'Inwood, Manhattan', rent: 2000, status: 'rented', views: 89, applications: 12 },
]

export const LANDLORD_APPLICATIONS: LandlordApplication[] = [
  { id: 'la-1', applicantName: 'Jordan M.', listingAddress: '31-14 30th Ave, Astoria', income: 85000, creditScore: 720, status: 'under_review', submittedAt: '2026-03-20' },
  { id: 'la-2', applicantName: 'Priya S.', listingAddress: '31-14 30th Ave, Astoria', income: 92000, creditScore: 760, status: 'pending', submittedAt: '2026-03-22' },
  { id: 'la-3', applicantName: 'Alex T.', listingAddress: '108-22 72nd Rd, Forest Hills', income: 78000, creditScore: 680, status: 'pending', submittedAt: '2026-03-19' },
]

export const LANDLORD_MAINTENANCE: MaintenanceTicket[] = [
  {
    id: 'lm-1',
    property: '31-14 30th Ave · Astoria',
    category: 'Plumbing',
    description: 'Tenant reports slow kitchen drain',
    urgency: 'medium',
    status: 'in_progress',
    createdAt: '2026-03-18',
    role: 'landlord',
  },
  {
    id: 'lm-2',
    property: '108-22 72nd Rd · Forest Hills',
    category: 'Appliance',
    description: 'Dishwasher not draining properly',
    urgency: 'low',
    status: 'open',
    createdAt: '2026-03-21',
    role: 'landlord',
  },
]

export const LANDLORD_RENT_COLLECTION = [
  { tenant: 'Luis R.', property: '507 W 207th St', amount: 2000, status: 'paid', date: '2026-03-01' },
  { tenant: 'Jordan M.', property: '31-14 30th Ave', amount: 2450, status: 'due', date: '2026-04-01' },
  { tenant: 'Priya S.', property: '108-22 72nd Rd', amount: 2300, status: 'overdue', date: '2026-03-01' },
]
