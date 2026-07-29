import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TENANT_APPLICATIONS } from '@/lib/data/tenant'

export const metadata = { title: 'My Applications — PropertyOwnersNYC' }

export default function ApplicationsPage({ searchParams }: { searchParams: { listing?: string } }) {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="My applications"
          description="Track the status of your rental applications."
        />

        {searchParams.listing && (
          <div className="mb-6 bg-accent-light border border-accent/20 rounded-xl p-4">
            <p className="text-sm font-semibold text-accent">Ready to apply?</p>
            <p className="text-sm text-gray-600 mt-1">Complete your application for listing #{searchParams.listing}.</p>
            <button className="mt-3 px-5 py-2.5 bg-accent text-white font-semibold rounded-lg text-sm hover:bg-accent-hover transition-colors">
              Start application
            </button>
          </div>
        )}

        <div className="space-y-3">
          {TENANT_APPLICATIONS.map((app) => (
            <div key={app.id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <Link href={`/listing/${app.listingId}`} className="font-semibold text-gray-900 hover:text-accent">
                    {app.listingTitle}
                  </Link>
                  <p className="text-sm text-gray-500 mt-0.5">{app.listingAddress}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    ${app.rent.toLocaleString()}/mo · Landlord: {app.landlordName}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">Submitted {app.submittedAt}</p>
                </div>
                <StatusBadge status={app.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
