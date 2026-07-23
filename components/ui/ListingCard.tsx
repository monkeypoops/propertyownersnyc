import Image from 'next/image'
import Link from 'next/link'

interface ListingCardProps {
  id: string
  neighborhood: string
  address: string
  unitType: string
  bedrooms: number
  bathrooms: number
  sqft: number
  rent: number
  amenities: string[]
  imageCount: number
  badge?: {
    text: string
    variant: 'verified' | 'adu' | 'basement'
  }
  landlord: {
    initials: string
    name: string
    meta: string
  }
  priceNote?: string
}

export function ListingCard({
  id,
  neighborhood,
  address,
  unitType,
  bedrooms,
  bathrooms,
  sqft,
  rent,
  amenities,
  imageCount,
  badge,
  landlord,
  priceNote,
}: ListingCardProps) {
  const badgeStyles = {
    verified: 'bg-success-bg text-success',
    adu: 'bg-info-bg text-info',
    basement: 'bg-warning-bg text-warning',
  }

  const amenityString = amenities.length > 0 ? ` · ${amenities.join(' · ')}` : ''

  return (
    <Link href={`/listing/${id}`} className="block">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-200">
        {/* Image */}
        <div className="relative h-60 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400 text-sm">
          <span>📷 {imageCount} Photos</span>
          {badge && (
            <span className={`absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-semibold shadow-card ${badgeStyles[badge.variant]}`}>
              {badge.text}
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              // Toggle favorite
            }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-lg shadow-card hover:scale-105 transition-transform"
          >
            ♡
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
          <h3 className="text-base font-semibold text-gray-900">{neighborhood}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{address}</p>
          <p className="text-sm text-gray-500 mt-1">
            {bedrooms === 0 ? 'Studio' : `${bedrooms} bedroom`} · {bathrooms} bath · {sqft} sq ft{amenityString}
          </p>
          <div className="flex items-baseline gap-1.5 mt-3">
            <span className="text-lg font-semibold text-gray-900">${rent.toLocaleString()}</span>
            <span className="text-sm text-gray-500">/month</span>
            {priceNote && (
              <span className="text-xs text-gray-400 ml-auto">{priceNote}</span>
            )}
          </div>
        </div>

        {/* Landlord Bar */}
        <div className="flex items-center gap-2.5 px-4 py-3 bg-gray-50 border-t border-gray-100">
          <div className="w-9 h-9 rounded-full bg-accent-light flex items-center justify-center text-sm font-semibold text-accent">
            {landlord.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">{landlord.name}</div>
            <div className="text-xs text-gray-500 truncate">{landlord.meta}</div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-success-bg text-success shrink-0">
            🔒 Verified
          </span>
        </div>
      </div>
    </Link>
  )
}