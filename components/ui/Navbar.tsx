'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LoginModal } from './LoginModal'

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<'renters' | 'owners' | null>(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginType, setLoginType] = useState<'tenant' | 'landlord'>('tenant')

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name)
  }

  const openLogin = (type: 'tenant' | 'landlord') => {
    setLoginType(type)
    setLoginOpen(true)
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    setMobileSection(null)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setMobileSection(null)
  }

  const toggleMobileSection = (section: 'renters' | 'owners') => {
    setMobileSection(mobileSection === section ? null : section)
  }

  return (
    <>
      {/* Top Bar — desktop only */}
      <div className="hidden md:block bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex justify-end gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1">📞 (212) 555-0199</span>
          <Link href="/help" className="hover:text-gray-900">❓ Help Center</Link>
          <button className="hover:text-gray-900">🌐 English ▾</button>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="sticky top-0 bg-white/98 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            {/* Logo */}
            <Link href="/" className="text-lg sm:text-xl lg:text-2xl font-bold text-accent shrink-0 min-w-0">
              Property<span className="text-gray-900">Owners</span>NYC
            </Link>

            {/* Desktop center nav */}
            <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('renters')}
                  className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${
                    openDropdown === 'renters'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  For Renters ▾
                </button>
                {openDropdown === 'renters' && (
                  <DesktopDropdown type="renters" onClose={() => setOpenDropdown(null)} />
                )}
              </div>

              <div className="relative">
                <button
                  onClick={() => toggleDropdown('owners')}
                  className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${
                    openDropdown === 'owners'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  For Owners ▾
                </button>
                {openDropdown === 'owners' && (
                  <DesktopDropdown type="owners" onClose={() => setOpenDropdown(null)} />
                )}
              </div>
            </div>

            {/* Desktop auth */}
            <div className="hidden md:flex gap-2 lg:gap-3 shrink-0">
              <button
                onClick={() => openLogin('tenant')}
                className="px-4 lg:px-5 py-2.5 rounded-lg border border-gray-200 font-semibold text-sm hover:bg-gray-50 transition-colors"
              >
                Log In
              </button>
              <button
                onClick={() => openLogin('landlord')}
                className="px-4 lg:px-5 py-2.5 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors"
              >
                Sign Up Free
              </button>
            </div>

            {/* Mobile controls */}
            <div className="flex md:hidden items-center gap-2 shrink-0">
              <button
                onClick={() => openLogin('landlord')}
                className="px-3 py-2 rounded-lg bg-accent text-white font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-colors"
              >
                Sign Up
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="p-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {mobileMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-3 pt-3 border-t border-gray-100 space-y-1 max-h-[70vh] overflow-y-auto">
              <MobileSection
                title="For Renters"
                isOpen={mobileSection === 'renters'}
                onToggle={() => toggleMobileSection('renters')}
                onClose={closeMobileMenu}
                type="renters"
              />
              <MobileSection
                title="For Owners"
                isOpen={mobileSection === 'owners'}
                onToggle={() => toggleMobileSection('owners')}
                onClose={closeMobileMenu}
                type="owners"
              />
              <button
                onClick={() => openLogin('tenant')}
                className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-200 font-semibold text-sm text-left hover:bg-gray-50"
              >
                Log In
              </button>
              <Link
                href="/help"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-sm text-gray-500 hover:text-gray-900"
              >
                ❓ Help Center
              </Link>
            </div>
          )}
        </div>
      </nav>

      {openDropdown && (
        <div className="fixed inset-0 z-40 hidden lg:block" onClick={() => setOpenDropdown(null)} />
      )}

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        defaultType={loginType}
      />
    </>
  )
}

function DesktopDropdown({ type, onClose }: { type: 'renters' | 'owners'; onClose: () => void }) {
  if (type === 'renters') {
    return (
      <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50">
        <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Find a Home</div>
        <Link href="/search" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={onClose}>
          <span>🏠</span>
          <div>
            <div className="font-medium text-sm">Search Listings</div>
            <div className="text-xs text-gray-500">Browse verified properties from small landlords</div>
          </div>
        </Link>
        <NavLink href="/renters/saved-searches" icon="🔍" title="Saved Searches" subtitle="Get alerts when new listings match" onClose={onClose} />
        <NavLink href="/renters/favorites" icon="❤️" title="Favorites" subtitle="Properties you've saved" onClose={onClose} />
        <div className="h-px bg-gray-100 my-2" />
        <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Apply & Move In</div>
        <NavLink href="/renters/applications" icon="📝" title="My Applications" subtitle="Track your application status" onClose={onClose} />
        <NavLink href="/renters/pay-rent" icon="💳" title="Pay Rent Online" subtitle="Secure payments to your landlord" onClose={onClose} />
        <NavLink href="/renters/maintenance" icon="🔧" title="Maintenance Requests" subtitle="Submit and track repair requests" onClose={onClose} />
      </div>
    )
  }

  return (
    <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50">
      <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">List & Manage</div>
      <Link href="/landlord/listings/new" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={onClose}>
        <span>📤</span>
        <div>
          <div className="font-medium text-sm">List Your Property</div>
          <div className="text-xs text-gray-500">Post your unit — free, no broker needed</div>
        </div>
      </Link>
      <Link href="/landlord/dashboard" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={onClose}>
        <span>📊</span>
        <div>
          <div className="font-medium text-sm">Landlord Dashboard</div>
          <div className="text-xs text-gray-500">Manage listings, applications & rent</div>
        </div>
      </Link>
      <NavLink href="/landlord/verify" icon="✅" title="Verify Ownership" subtitle="ACRIS verification & ID check" onClose={onClose} />
      <div className="h-px bg-gray-100 my-2" />
      <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Financial Tools</div>
      <NavLink href="/landlord/rent" icon="💰" title="Collect Rent Online" subtitle="Automatic deposits, reminders & late fees" onClose={onClose} />
      <NavLink href="/landlord/lease-generator" icon="📄" title="NYC Lease Generator" subtitle="Compliant leases with required riders" onClose={onClose} />
      <div className="h-px bg-gray-100 my-2" />
      <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Maintenance & Compliance</div>
      <NavLink href="/landlord/maintenance" icon="🔧" title="Maintenance Requests" subtitle="Track and resolve tenant requests" onClose={onClose} />
      <NavLink href="/landlord/adu-guide" icon="🏗️" title="ADU & Basement Guide" subtitle="Legalize your unit — grants available" onClose={onClose} />
    </div>
  )
}

function MobileSection({
  title,
  isOpen,
  onToggle,
  onClose,
  type,
}: {
  title: string
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
  type: 'renters' | 'owners'
}) {
  const renterLinks = [
    { href: '/search', icon: '🏠', label: 'Search Listings' },
    { href: '/renters/saved-searches', icon: '🔍', label: 'Saved Searches' },
    { href: '/renters/favorites', icon: '❤️', label: 'Favorites' },
    { href: '/renters/applications', icon: '📝', label: 'My Applications' },
    { href: '/renters/pay-rent', icon: '💳', label: 'Pay Rent Online' },
    { href: '/renters/maintenance', icon: '🔧', label: 'Maintenance Requests' },
  ]

  const ownerLinks = [
    { href: '/landlord/listings/new', icon: '📤', label: 'List Your Property' },
    { href: '/landlord/dashboard', icon: '📊', label: 'Landlord Dashboard' },
    { href: '/landlord/verify', icon: '✅', label: 'Verify Ownership' },
    { href: '/landlord/rent', icon: '💰', label: 'Collect Rent Online' },
    { href: '/landlord/lease-generator', icon: '📄', label: 'NYC Lease Generator' },
    { href: '/landlord/maintenance', icon: '🔧', label: 'Maintenance Requests' },
    { href: '/landlord/adu-guide', icon: '🏗️', label: 'ADU & Basement Guide' },
  ]

  const links = type === 'renters' ? renterLinks : ownerLinks

  return (
    <div className="rounded-xl border border-gray-100 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 font-semibold text-sm bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        {title}
        <span className="text-gray-400">{isOpen ? '▴' : '▾'}</span>
      </button>
      {isOpen && (
        <div className="py-1 bg-white">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function NavLink({ href, icon, title, subtitle, onClose }: { href: string; icon: string; title: string; subtitle: string; onClose: () => void }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={onClose}>
      <span>{icon}</span>
      <div>
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs text-gray-500">{subtitle}</div>
      </div>
    </Link>
  )
}
