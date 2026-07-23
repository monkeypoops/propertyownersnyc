'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LoginModal } from './LoginModal'

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginType, setLoginType] = useState<'tenant' | 'landlord'>('tenant')
  const pathname = usePathname()

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name)
  }

  const openLogin = (type: 'tenant' | 'landlord') => {
    setLoginType(type)
    setLoginOpen(true)
    setOpenDropdown(null)
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-end gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1">📞 (212) 555-0199</span>
          <Link href="/help" className="hover:text-gray-900">❓ Help Center</Link>
          <button className="hover:text-gray-900">🌐 English ▾</button>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="sticky top-0 bg-white/98 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between relative">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-accent shrink-0">
              Property<span className="text-gray-900">Owners</span>NYC
            </Link>

            {/* Center: Dual Nav */}
            <div className="absolute left-1/2 -translate-x-1/2 flex gap-1">
              {/* For Renters */}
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
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50">
                    <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Find a Home</div>
                    <Link href="/search" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={() => setOpenDropdown(null)}>
                      <span>🏠</span>
                      <div>
                        <div className="font-medium text-sm">Search Listings</div>
                        <div className="text-xs text-gray-500">Browse verified properties from small landlords</div>
                      </div>
                    </Link>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>🔍</span>
                      <div>
                        <div className="font-medium text-sm">Saved Searches</div>
                        <div className="text-xs text-gray-500">Get alerts when new listings match</div>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>❤️</span>
                      <div>
                        <div className="font-medium text-sm">Favorites</div>
                        <div className="text-xs text-gray-500">Properties you've saved</div>
                      </div>
                    </button>
                    <div className="h-px bg-gray-100 my-2" />
                    <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Apply & Move In</div>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>📝</span>
                      <div>
                        <div className="font-medium text-sm">My Applications</div>
                        <div className="text-xs text-gray-500">Track your application status</div>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>💳</span>
                      <div>
                        <div className="font-medium text-sm">Pay Rent Online</div>
                        <div className="text-xs text-gray-500">Secure payments to your landlord</div>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>🔧</span>
                      <div>
                        <div className="font-medium text-sm">Maintenance Requests</div>
                        <div className="text-xs text-gray-500">Submit and track repair requests</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* For Owners */}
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
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50">
                    <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">List & Manage</div>
                    <Link href="/landlord/dashboard" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={() => setOpenDropdown(null)}>
                      <span>📤</span>
                      <div>
                        <div className="font-medium text-sm">List Your Property</div>
                        <div className="text-xs text-gray-500">Post your unit — free, no broker needed</div>
                      </div>
                    </Link>
                    <Link href="/landlord/dashboard" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50" onClick={() => setOpenDropdown(null)}>
                      <span>📊</span>
                      <div>
                        <div className="font-medium text-sm">Landlord Dashboard</div>
                        <div className="text-xs text-gray-500">Manage listings, applications & rent</div>
                      </div>
                    </Link>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>✅</span>
                      <div>
                        <div className="font-medium text-sm">Verify Ownership</div>
                        <div className="text-xs text-gray-500">ACRIS verification & ID check</div>
                      </div>
                    </button>
                    <div className="h-px bg-gray-100 my-2" />
                    <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Financial Tools</div>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>💰</span>
                      <div>
                        <div className="font-medium text-sm">Collect Rent Online</div>
                        <div className="text-xs text-gray-500">Automatic deposits, reminders & late fees</div>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>📄</span>
                      <div>
                        <div className="font-medium text-sm">NYC Lease Generator</div>
                        <div className="text-xs text-gray-500">Compliant leases with required riders</div>
                      </div>
                    </button>
                    <div className="h-px bg-gray-100 my-2" />
                    <div className="px-5 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Maintenance & Compliance</div>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>🔧</span>
                      <div>
                        <div className="font-medium text-sm">Maintenance Requests</div>
                        <div className="text-xs text-gray-500">Track and resolve tenant requests</div>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 text-left">
                      <span>🏗️</span>
                      <div>
                        <div className="font-medium text-sm">ADU & Basement Guide</div>
                        <div className="text-xs text-gray-500">Legalize your unit — grants available</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Auth */}
            <div className="flex gap-3 shrink-0">
              <button
                onClick={() => openLogin('tenant')}
                className="px-5 py-2.5 rounded-lg border border-gray-200 font-semibold text-sm hover:bg-gray-50 transition-colors"
              >
                Log In
              </button>
              <button
                onClick={() => openLogin('landlord')}
                className="px-5 py-2.5 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors"
              >
                Sign Up Free
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Click outside to close dropdowns */}
      {openDropdown && (
        <div className="fixed inset-0 z-40" onClick={() => setOpenDropdown(null)} />
      )}

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        defaultType={loginType}
      />
    </>
  )
}