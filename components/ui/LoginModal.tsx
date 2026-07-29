'use client'

import { useState } from 'react'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  defaultType: 'tenant' | 'landlord'
}

export function LoginModal({ isOpen, onClose, defaultType }: LoginModalProps) {
  const [type, setType] = useState<'tenant' | 'landlord'>(defaultType)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-xl relative max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">×</button>
        
        <h2 className="text-2xl font-bold mb-2">Welcome to PropertyOwnersNYC</h2>
        <p className="text-gray-500 mb-6">Log in or create your free account</p>
        
        <div className="flex rounded-lg border border-gray-100 overflow-hidden mb-6">
          <button
            onClick={() => setType('tenant')}
            className={`flex-1 py-3 text-sm font-semibold ${type === 'tenant' ? 'bg-white text-accent' : 'bg-gray-50'}`}
          >
            I'm a Tenant
          </button>
          <button
            onClick={() => setType('landlord')}
            className={`flex-1 py-3 text-sm font-semibold ${type === 'landlord' ? 'bg-white text-accent' : 'bg-gray-50'}`}
          >
            I'm a Landlord
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Email</label>
            <input type="email" placeholder="you@email.com" className="w-full px-4 py-3 border border-gray-100 rounded-lg outline-none focus:border-accent" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Password</label>
            <input type="password" placeholder="Enter your password" className="w-full px-4 py-3 border border-gray-100 rounded-lg outline-none focus:border-accent" />
          </div>
        </div>

        <button className="w-full mt-6 py-3.5 bg-accent text-white font-semibold rounded-lg hover:bg-accent-hover transition-colors">
          Continue
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account? <a href="#" className="text-accent font-semibold">Sign up free</a>
        </p>
      </div>
    </div>
  )
}