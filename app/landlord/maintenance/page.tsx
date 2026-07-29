'use client'

import { useState } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { LANDLORD_MAINTENANCE } from '@/lib/data/tenant'

export default function LandlordMaintenancePage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Maintenance requests"
          description="Track and resolve tenant repair requests."
          backHref="/landlord/dashboard"
          backLabel="Dashboard"
        />

        <div className="space-y-3">
          {LANDLORD_MAINTENANCE.map((ticket) => (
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
              {ticket.status === 'open' && (
                <div className="mt-3 flex gap-2">
                  <button className="px-4 py-2 bg-gray-900 text-white text-xs font-semibold rounded-lg">Mark in progress</button>
                  <button className="px-4 py-2 border border-gray-200 text-xs font-semibold rounded-lg hover:bg-gray-50">Add note</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
