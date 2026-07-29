'use client'

import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'

export default function LeaseGeneratorPage() {
  return (
    <PageShell>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="NYC lease generator"
          description="Generate compliant leases with all required NYC riders and disclosures."
          backHref="/landlord/dashboard"
          backLabel="Dashboard"
        />

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Tenant name</label>
              <input type="text" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Monthly rent</label>
              <input type="number" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Property address</label>
            <input type="text" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Lease start</label>
              <input type="date" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Lease term</label>
              <select className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm bg-white">
                <option>1 year</option>
                <option>2 years</option>
                <option>Month-to-month</option>
              </select>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <p className="text-sm font-semibold">Included NYC riders</p>
            {['Lead paint disclosure', 'Bedbug history', 'Sprinkler system notice', 'Stabilization rider (if applicable)', 'Window guard notice'].map((r) => (
              <label key={r} className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" defaultChecked className="rounded" />
                {r}
              </label>
            ))}
          </div>

          <button type="submit" className="w-full py-3.5 bg-accent text-white font-semibold rounded-lg hover:bg-accent-hover transition-colors">
            Generate lease PDF
          </button>
        </form>
      </div>
    </PageShell>
  )
}
