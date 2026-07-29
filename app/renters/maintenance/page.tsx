'use client'

import { useState } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TENANT_MAINTENANCE } from '@/lib/data/tenant'

export default function TenantMaintenancePage() {
  const [showForm, setShowForm] = useState(false)

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Maintenance requests"
          description="Submit and track repair requests for your rental."
        />

        <button
          onClick={() => setShowForm(!showForm)}
          className="mb-6 w-full sm:w-auto px-5 py-2.5 bg-accent text-white font-semibold rounded-lg text-sm hover:bg-accent-hover transition-colors"
        >
          + New request
        </button>

        {showForm && (
          <form className="mb-8 bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:p-5 space-y-4" onSubmit={(e) => { e.preventDefault(); setShowForm(false) }}>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Category</label>
              <select className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm bg-white">
                <option>Plumbing</option>
                <option>Heat</option>
                <option>Electrical</option>
                <option>Appliance</option>
                <option>Structural</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Description</label>
              <textarea rows={3} placeholder="Describe the issue..." className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Urgency</label>
              <select className="w-full px-4 py-3 border border-gray-100 rounded-lg text-sm bg-white">
                <option value="low">Low — can wait a week</option>
                <option value="medium">Medium — within a few days</option>
                <option value="high">High — needs attention soon</option>
                <option value="emergency">Emergency — safety issue</option>
              </select>
            </div>
            <button type="submit" className="w-full py-3 bg-gray-900 text-white font-semibold rounded-lg text-sm">Submit request</button>
          </form>
        )}

        <div className="space-y-3">
          {TENANT_MAINTENANCE.map((ticket) => (
            <div key={ticket.id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-900">{ticket.category}</p>
                  <p className="text-sm text-gray-500">{ticket.property}</p>
                </div>
                <div className="flex gap-2">
                  <StatusBadge status={ticket.urgency} />
                  <StatusBadge status={ticket.status} />
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{ticket.description}</p>
              <p className="text-xs text-gray-400 mt-2">Submitted {ticket.createdAt}</p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
