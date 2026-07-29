import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { LANDLORD_RENT_COLLECTION } from '@/lib/data/tenant'

export const metadata = { title: 'Collect Rent — PropertyOwnersNYC' }

export default function CollectRentPage() {
  const totalDue = LANDLORD_RENT_COLLECTION.filter((p) => p.status !== 'paid').reduce((s, p) => s + p.amount, 0)

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Collect rent online"
          description="Automatic deposits, payment reminders, and late fee tracking."
          backHref="/landlord/dashboard"
          backLabel="Dashboard"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500">Outstanding</p>
            <p className="text-2xl font-bold text-gray-900">${totalDue.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500">Collected this month</p>
            <p className="text-2xl font-bold text-success">$2,000</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500">Auto-pay enrolled</p>
            <p className="text-2xl font-bold text-gray-900">1 tenant</p>
          </div>
        </div>

        <div className="space-y-3">
          {LANDLORD_RENT_COLLECTION.map((payment, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-gray-900">{payment.tenant}</p>
                <p className="text-sm text-gray-500">{payment.property}</p>
                <p className="text-xs text-gray-400 mt-1">Due {payment.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold">${payment.amount.toLocaleString()}</span>
                <StatusBadge status={payment.status} />
                {payment.status !== 'paid' && (
                  <button className="px-3 py-1.5 text-xs font-semibold border border-gray-200 rounded-lg hover:bg-gray-50">Send reminder</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
