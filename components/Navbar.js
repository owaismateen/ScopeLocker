"use client"

import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '../context/AuthContext'
import { LogOut, User as UserIcon } from 'lucide-react'

export default function Navbar() {
  const { user, openAuthModal, logout } = useAuth()

  const isClient = user && user.role === 'client'

  const formattedRole = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase()
    : 'Freelancer'

  return (
    <header className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center border border-ghost-white rounded-[10px] bg-black p-4 md:p-6 mb-8 gap-4 select-none">
      <Link href="/" className="flex items-center gap-3">
        <div className="relative w-10 h-10 flex items-center justify-center">
          <Image
            src="/logo.png"
            alt="ScopeLocker Logo"
            width={40}
            height={40}
            className="object-contain w-full h-full"
            priority
          />
        </div>
        <span className="font-heading font-semibold text-2xl tracking-tighter text-white">ScopeLocker</span>
      </Link>

      <nav className="flex items-center gap-4 sm:gap-6">
        {user ? (
          <>
            {!isClient && (
              <Link href="/scopelocker" className="font-heading font-semibold text-xs sm:text-sm tracking-wide text-white hover:underline">
                ScopeLocker
              </Link>
            )}
            <Link href="/contract" className="font-heading font-semibold text-xs sm:text-sm tracking-wide text-white hover:underline">
              Contract Builder
            </Link>
            <div className="flex items-center gap-3 pl-2 border-l border-zinc-800">
              <div className="flex items-center gap-2 bg-zinc-900 border border-ghost-white rounded-[10px] px-3 py-1.5 text-xs text-white">
                <UserIcon className="w-3.5 h-3.5" />
                <span className="max-w-[100px] truncate">{user.name || user.email}</span>
                <span className="bg-white text-black text-[10px] font-semibold px-1.5 py-0.5 rounded">
                  {formattedRole}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 text-zinc-400 hover:text-white transition"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => openAuthModal('login')}
              className="font-heading font-semibold text-xs sm:text-sm text-white hover:underline px-3 py-1.5"
            >
              Log in
            </button>
            <button
              onClick={() => openAuthModal('signup')}
              className="hk-button"
            >
              <span className="hk-button-inner">
                Sign up
              </span>
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
