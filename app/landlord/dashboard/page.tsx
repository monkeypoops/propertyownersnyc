import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { LANDLORD_APPLICATIONS, LANDLORD_LISTINGS } from '@/lib/data/tenant'

export const metadata = { title: 'Landlord Dashboard — PropertyOwnersNYC' }

export default function LandlordDashboardPage() {
  const activeListings = LANDLORD_LISTINGS.filter((l) => l.status === 'active')
  const pendingApps = LANDLORD_APPLICATIONS.filter((a) => a.status === 'pending' || a.status === 'under_review')
  const totalViews = LANDLORD_LISTINGS.reduce((sum, l) => sum + l.views, 0)

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Landlord dashboard"
          description="Manage your listings, review applications, and collect rent — all in one place."
        />

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Active listings', value: activeListings.length },
            { label: 'Total views', value: totalViews },
            { label: 'Pending apps', value: pendingApps.length },
            { label: 'Verified', value: '✓' },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <Link href="/landlord/listings/new" className="p-4 bg-accent text-white rounded-xl font-semibold text-sm text-center hover:bg-accent-hover transition-colors">
            + List a property
          </Link>
          <Link href="/landlord/verify" className="p-4 border border-gray-200 rounded-xl font-semibold text-sm text-center hover:bg-gray-50 transition-colors">
            Verify ownership
          </Link>
          <Link href="/landlord/rent" className="p-4 border border-gray-200 rounded-xl font-semibold text-sm text-center hover:bg-gray-50 transition-colors">
            Collect rent
          </Link>
        </div>

        {/* Listings */}
        <h2 className="font-semibold text-lg mb-3">Your listings</h2>
        <div className="space-y-3 mb-8">
          {LANDLORD_LISTINGS.map((listing) => (
            <div key={listing.id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-gray-900">{listing.neighborhood}</p>
                <p className="text-sm text-gray-500">{listing.address}</p>
                <p className="text-sm font-semibold mt-1">${listing.rent.toLocaleString()}/mo</p>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{listing.views} views</span>
                <span>{listing.applications} apps</span>
                <StatusBadge status={listing.status} />
              </div>
            </div>
          ))}
        </div>

        {/* Recent applications */}
        <h2 className="font-semibold text-lg mb-3">Recent applications</h2>
        <div className="space-y-3">
          {LANDLORD_APPLICATIONS.map((app) => (
            <div key={app.id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-gray-900">{app.applicantName}</p>
                <p className="text-sm text-gray-500">{app.listingAddress}</p>
                <p className="text-xs text-gray-400 mt-1">Income: ${app.income.toLocaleString()} · Credit: {app.creditScore}</p>
              </div>
              <StatusBadge status={app.status} />
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
