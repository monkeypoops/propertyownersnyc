import { Navbar } from '@/components/ui/Navbar'
import { SearchBar } from '@/components/ui/SearchBar'
import { ListingCard } from '@/components/ui/ListingCard'
import { FilterSidebar } from '@/components/ui/FilterSidebar'

const LISTINGS = [
  {
    id: '1',
    neighborhood: 'Astoria, Queens',
    address: '31-14 30th Ave · 2nd Floor',
    unitType: '1 bedroom',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    rent: 2450,
    amenities: ['Washer', 'Elevator'],
    imageCount: 6,
    badge: { text: '✓ Verified Owner', variant: 'verified' as const },
    landlord: { initials: 'MG', name: 'Maria G.', meta: 'Verified owner since 2019 · 100% response' },
    priceNote: 'No broker fee',
  },
  {
    id: '2',
    neighborhood: 'Bed-Stuy, Brooklyn',
    address: '442 Marcus Garvey Blvd · Backyard Cottage',
    unitType: 'Studio',
    bedrooms: 0,
    bathrooms: 1,
    sqft: 480,
    rent: 1950,
    amenities: ['Washer/Dryer', 'Private entrance'],
    imageCount: 4,
    badge: { text: 'ADU · C of O', variant: 'adu' as const },
    landlord: { initials: 'JT', name: 'James & Denise T.', meta: 'Verified owners · Live on-site · ADU certified' },
    priceNote: 'No broker fee',
  },
  {
    id: '3',
    neighborhood: 'Washington Heights, Manhattan',
    address: '187 Pinehurst Ave · Garden Level',
    unitType: '2 bedroom',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 720,
    rent: 2100,
    amenities: ['Washer', 'Backyard access'],
    imageCount: 5,
    badge: { text: '✓ Verified Owner', variant: 'verified' as const },
    landlord: { initials: 'RL', name: 'Rosa L.', meta: 'Verified owner since 2008 · Ground-floor specialist' },
    priceNote: 'Heat & HW incl.',
  },
  {
    id: '4',
    neighborhood: 'Parkchester, Bronx',
    address: '1420 Zerega Ave · 3rd Floor',
    unitType: '2 bedroom',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 800,
    rent: 2200,
    amenities: ['Elevator', 'Laundry in bldg'],
    imageCount: 7,
    badge: { text: '✓ Verified Owner', variant: 'verified' as const },
    landlord: { initials: 'KP', name: 'Kevin P.', meta: 'Verified owner · 3 properties · Voucher-friendly' },
    priceNote: 'Accepts vouchers',
  },
  {
    id: '5',
    neighborhood: 'Sunnyside, Queens',
    address: '45-12 48th St · Basement Unit',
    unitType: '1 bedroom',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 550,
    rent: 1650,
    amenities: ['Washer/Dryer', 'Separate entrance'],
    imageCount: 3,
    badge: { text: 'Legal Basement · ATR', variant: 'basement' as const },
    landlord: { initials: 'SC', name: 'Sofia C.', meta: 'Verified owner · ATR program active' },
    priceNote: 'ATR Milestone 3 of 10',
  },
  {
    id: '6',
    neighborhood: 'Crown Heights, Brooklyn',
    address: '832 St. Marks Ave · Parlor Floor',
    unitType: '3 bedroom',
    bedrooms: 3,
    bathrooms: 1.5,
    sqft: 1100,
    rent: 3200,
    amenities: ['Brownstone', 'Washer'],
    imageCount: 8,
    badge: { text: '✓ Verified Owner', variant: 'verified' as const },
    landlord: { initials: 'DW', name: 'David W.', meta: 'Verified owner since 2015 · Lives in building' },
    priceNote: 'No broker fee',
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero */}
      <div className="text-center pt-12 pb-6">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Find your next home from a verified NYC landlord
        </h1>
        <p className="mt-3 text-lg text-gray-500 max-w-xl mx-auto">
          No broker fees. No scams. Just real small landlords with verified properties.
        </p>
      </div>

      <SearchBar />

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap gap-2 mb-5">
          {['All Homes', 'Apartments', 'Legal Basements', 'ADUs & Cottages', 'Accepts Vouchers'].map((tab, i) => (
            <button
              key={tab}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                i === 0
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-100 text-gray-500 hover:border-gray-900 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ADU Banner */}
        <div className="bg-info-bg border border-info/15 rounded-xl p-4 mb-6 flex items-start gap-3.5">
          <span className="text-xl shrink-0">🏠</span>
          <div>
            <h4 className="font-semibold text-sm">ADUs & Legal Basements Now Welcome</h4>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              Following NYC's Local Laws 126/127, we support listings for legal ADUs, backyard cottages, and basement apartments with proper ATR certification or Certificate of Occupancy.{' '}
              <a href="#" className="text-info font-semibold hover:underline">Learn about compliance requirements →</a>
            </p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 pb-12">
          <FilterSidebar />
          
          <div>
            <div className="flex justify-between items-center mb-5">
              <span className="text-sm text-gray-500">24 verified listings in your search</span>
              <select className="px-3.5 py-2 rounded-lg border border-gray-100 text-sm bg-white">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {LISTINGS.map(listing => (
                <ListingCard key={listing.id} {...listing} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}