import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'

export const metadata = { title: 'ADU & Basement Guide — PropertyOwnersNYC' }

const STEPS = [
  { title: 'Check eligibility', body: 'Confirm your property is in a qualifying zone under Local Law 126/127. Most 1-4 family homes in NYC are eligible.' },
  { title: 'Get a professional assessment', body: 'Hire a licensed architect or engineer to evaluate your basement or accessory space for code compliance.' },
  { title: 'Apply for ATR certification', body: 'Submit your application to the NYC Department of Buildings Accessory Transformation Program (ATR).' },
  { title: 'Complete renovations', body: 'Make required safety upgrades: egress windows, ceiling height, fire separation, and proper ventilation.' },
  { title: 'Obtain Certificate of Occupancy', body: 'After passing inspection, receive your updated C of O and list your legal unit on PropertyOwnersNYC.' },
]

export default function AduGuidePage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="ADU & basement guide"
          description="Legalize your basement apartment or backyard cottage under NYC Local Laws 126/127. Grants may be available."
          backHref="/landlord/dashboard"
          backLabel="Dashboard"
        />

        <div className="bg-info-bg border border-info/15 rounded-xl p-4 mb-8">
          <p className="text-sm font-semibold">💰 NYC ATR grants available</p>
          <p className="text-sm text-gray-600 mt-1">Up to $120,000 in funding for qualifying basement conversions through the Accessory Transformation Program.</p>
        </div>

        <div className="space-y-6">
          {STEPS.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold shrink-0">
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link href="/landlord/listings/new" className="flex-1 py-3 bg-accent text-white font-semibold rounded-lg text-center hover:bg-accent-hover transition-colors">
            List your legal unit
          </Link>
          <Link href="/landlord/verify" className="flex-1 py-3 border border-gray-200 font-semibold rounded-lg text-center hover:bg-gray-50 transition-colors">
            Start verification
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
