'use client'

import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'

export default function NewListingPage() {
  return (
    <PageShell>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="List your property"
          description="Post your unit for free — no broker needed. Verified landlords get more applicants."
          backHref="/landlord/dashboard"
          backLabel="Dashboard"
        />

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <fieldset className="space-y-4">
            <legend className="font-semibold text-gray-900 mb-2">Property details</legend>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Street address</label>
              <input type="text" placeholder="123 Main St" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">Borough</label>
                <select className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm bg-white">
                  {['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'].map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Neighborhood</label>
                <input type="text" placeholder="e.g. Astoria" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">Bedrooms</label>
                <select className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm bg-white">
                  <option>Studio</option><option>1</option><option>2</option><option>3+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Bathrooms</label>
                <input type="number" step="0.5" defaultValue="1" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Sq ft</label>
                <input type="number" placeholder="650" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Monthly rent</label>
              <input type="number" placeholder="2500" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Property type</label>
              <select className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm bg-white">
                <option>Whole unit</option>
                <option>Room</option>
                <option>Garden apartment</option>
                <option>Legal basement</option>
                <option>ADU / backyard cottage</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Description</label>
              <textarea rows={4} placeholder="Describe your unit..." className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="rounded" />
              Accepts housing vouchers (CityFHEPS, Section 8)
            </label>
          </fieldset>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button type="submit" className="flex-1 py-3.5 bg-accent text-white font-semibold rounded-lg hover:bg-accent-hover transition-colors">
              Publish listing
            </button>
            <Link href="/landlord/dashboard" className="flex-1 py-3.5 border border-gray-200 font-semibold rounded-lg text-center hover:bg-gray-50 transition-colors">
              Save draft
            </Link>
          </div>
        </form>
      </div>
    </PageShell>
  )
}
