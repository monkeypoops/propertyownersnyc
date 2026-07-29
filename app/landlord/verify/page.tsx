'use client'

import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'

export default function VerifyOwnershipPage() {
  return (
    <PageShell>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Verify ownership"
          description="Confirm you own the property via ACRIS records and ID verification. Verified landlords get a trust badge."
          backHref="/landlord/dashboard"
          backLabel="Dashboard"
        />

        <div className="mb-6 flex items-center gap-3">
          <StatusBadge status="under_review" />
          <span className="text-sm text-gray-500">Step 2 of 3 — ID verification pending</span>
        </div>

        <div className="space-y-6">
          <div className="bg-success-bg border border-success/20 rounded-xl p-4 flex items-start gap-3">
            <span className="text-success text-lg">✓</span>
            <div>
              <p className="font-semibold text-sm">ACRIS verified</p>
              <p className="text-sm text-gray-600 mt-0.5">Block 1234, Lot 56 — Manhattan</p>
            </div>
          </div>

          <form className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <h3 className="font-semibold">ID verification</h3>
            <p className="text-sm text-gray-500">Upload a government-issued photo ID to complete verification.</p>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
              <p className="text-sm text-gray-500">Drag & drop or click to upload</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG, or PDF · Max 10MB</p>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">ACRIS Block</label>
              <input type="text" placeholder="e.g. 1234" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">ACRIS Lot</label>
              <input type="text" placeholder="e.g. 56" className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <button type="submit" className="w-full py-3 bg-gray-900 text-white font-semibold rounded-lg text-sm">Submit for review</button>
          </form>
        </div>
      </div>
    </PageShell>
  )
}
