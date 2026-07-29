import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/layout/PageShell'
import { FavoriteButton } from '@/components/ui/FavoriteButton'
import { getListingById } from '@/lib/data/listings'

export async function generateMetadata({ params }: { params: { id: string } }) {
  const listing = getListingById(params.id)
  if (!listing) return { title: 'Listing Not Found' }
  return {
    title: `${listing.neighborhood} — $${listing.rent.toLocaleString()}/mo | PropertyOwnersNYC`,
    description: listing.description,
  }
}

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const listing = getListingById(params.id)
  if (!listing) notFound()

  const badgeStyles = {
    verified: 'bg-success-bg text-success',
    adu: 'bg-info-bg text-info',
    basement: 'bg-warning-bg text-warning',
  }

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <Link href="/search" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4">
          ← Back to search
        </Link>

        {/* Photo gallery placeholder */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-2xl overflow-hidden mb-6">
          <div className="h-64 sm:h-80 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400">
            📷 Photo 1 of {listing.imageCount}
          </div>
          <div className="hidden sm:grid grid-rows-2 gap-2">
            <div className="bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400 text-sm">📷 Photo 2</div>
            <div className="bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400 text-sm">📷 Photo 3</div>
          </div>
          <FavoriteButton listingId={listing.id} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
          <div>
            <div className="flex flex-wrap items-start gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{listing.neighborhood}</h1>
              {listing.badge && (
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${badgeStyles[listing.badge.variant]}`}>
                  {listing.badge.text}
                </span>
              )}
            </div>
            <p className="text-gray-500">{listing.address}</p>
            <p className="text-gray-500 mt-1">
              {listing.bedrooms === 0 ? 'Studio' : `${listing.bedrooms} bed`} · {listing.bathrooms} bath · {listing.sqft} sq ft · {listing.borough}
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">${listing.rent.toLocaleString()}</span>
              <span className="text-gray-500">/month</span>
              {listing.priceNote && <span className="text-sm text-gray-400 ml-2">{listing.priceNote}</span>}
            </div>

            <div className="mt-8">
              <h2 className="font-semibold text-lg mb-3">About this home</h2>
              <p className="text-gray-600 leading-relaxed">{listing.description}</p>
            </div>

            <div className="mt-8">
              <h2 className="font-semibold text-lg mb-3">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {listing.amenities.map((a) => (
                  <span key={a} className="px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full text-sm">{a}</span>
                ))}
              </div>
            </div>

            {listing.acceptsVouchers && (
              <div className="mt-8 bg-info-bg border border-info/15 rounded-xl p-4">
                <h2 className="font-semibold text-sm mb-1">Voucher-friendly</h2>
                <p className="text-sm text-gray-600">Accepts: {listing.voucherTypes.join(', ')}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card sticky top-24">
              <Link
                href={`/renters/applications?listing=${listing.id}`}
                className="block w-full py-3.5 bg-accent text-white font-semibold rounded-xl text-center hover:bg-accent-hover transition-colors"
              >
                Apply Now
              </Link>
              <p className="text-xs text-gray-400 text-center mt-2">No application fee · Verified landlord</p>

              <div className="mt-5 pt-5 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center text-lg font-semibold text-accent">
                    {listing.landlord.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{listing.landlord.name}</div>
                    <div className="text-xs text-gray-500">{listing.landlord.meta}</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-sm font-semibold">{listing.landlord.responseRate}%</div>
                    <div className="text-xs text-gray-500">Response</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-sm font-semibold">{listing.landlord.propertiesCount}</div>
                    <div className="text-xs text-gray-500">Properties</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
