import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { RENT_PAYMENTS } from '@/lib/data/tenant'

export const metadata = { title: 'Pay Rent — PropertyOwnersNYC' }

export default function PayRentPage() {
  const due = RENT_PAYMENTS.filter((p) => p.status === 'due' || p.status === 'overdue')
  const history = RENT_PAYMENTS.filter((p) => p.status === 'paid')

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Pay rent online"
          description="Secure payments directly to your verified landlord. No third-party fees."
        />

        {due.length > 0 && (
          <div className="mb-8">
            <h2 className="font-semibold text-gray-900 mb-3">Due now</h2>
            <div className="space-y-3">
              {due.map((payment) => (
                <div key={payment.id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">{payment.property}</p>
                    <p className="text-sm text-gray-500">Due {payment.dueDate} · {payment.landlordName}</p>
                    <div className="mt-2"><StatusBadge status={payment.status} /></div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">${payment.amount.toLocaleString()}</p>
                    <button className="mt-2 px-5 py-2.5 bg-accent text-white font-semibold rounded-lg text-sm hover:bg-accent-hover transition-colors w-full sm:w-auto">
                      Pay now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-semibold text-gray-900 mb-3">Payment history</h2>
          <div className="space-y-2">
            {history.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">{payment.property}</p>
                  <p className="text-xs text-gray-500">{payment.dueDate}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">${payment.amount.toLocaleString()}</span>
                  <StatusBadge status={payment.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
