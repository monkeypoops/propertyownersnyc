import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'

export const metadata = { title: 'Help Center — PropertyOwnersNYC' }

const FAQ = [
  { q: 'How does landlord verification work?', a: 'We verify ownership through NYC ACRIS property records and a government-issued ID check. Verified landlords receive a trust badge on all listings.' },
  { q: 'Are there broker fees?', a: 'Never. PropertyOwnersNYC connects renters directly with small landlords. There are no broker fees on any listing.' },
  { q: 'Can I list a basement apartment?', a: 'Yes, if it has proper ATR certification or an updated Certificate of Occupancy under Local Laws 126/127. See our ADU & Basement Guide for details.' },
  { q: 'Do you accept housing vouchers?', a: 'Many landlords on our platform accept CityFHEPS and Section 8 vouchers. Use the "Accepts Vouchers" filter when searching.' },
  { q: 'How do I apply for a listing?', a: 'Click "Apply Now" on any listing page. You\'ll submit basic info and documents directly to the landlord — no application fees.' },
  { q: 'Is it free to list my property?', a: 'Yes. Listing is completely free for verified small landlords. We make money from optional premium tools like rent collection.' },
]

const SECTIONS = [
  { title: 'For Renters', links: [
    { href: '/search', label: 'Search listings' },
    { href: '/renters/applications', label: 'My applications' },
    { href: '/renters/pay-rent', label: 'Pay rent online' },
    { href: '/renters/maintenance', label: 'Maintenance requests' },
  ]},
  { title: 'For Landlords', links: [
    { href: '/landlord/dashboard', label: 'Dashboard' },
    { href: '/landlord/listings/new', label: 'List a property' },
    { href: '/landlord/verify', label: 'Verify ownership' },
    { href: '/landlord/adu-guide', label: 'ADU & basement guide' },
  ]},
]

export default function HelpPage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Help center"
          description="Answers to common questions about renting and listing on PropertyOwnersNYC."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {SECTIONS.map((section) => (
            <div key={section.title} className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-sm mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-accent hover:underline">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="font-semibold text-lg mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQ.map((item) => (
            <details key={item.q} className="bg-white border border-gray-100 rounded-xl group">
              <summary className="px-4 py-3 font-semibold text-sm cursor-pointer list-none flex justify-between items-center">
                {item.q}
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <p className="px-4 pb-4 text-sm text-gray-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 bg-accent-light rounded-xl p-5 text-center">
          <p className="font-semibold text-gray-900">Still need help?</p>
          <p className="text-sm text-gray-600 mt-1">Call us at (212) 555-0199 or email support@propertyownersnyc.com</p>
        </div>
      </div>
    </PageShell>
  )
}
