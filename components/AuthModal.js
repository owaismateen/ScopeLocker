"use client"

import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { X, Lock, Mail, User, Briefcase, UserCheck } from 'lucide-react'

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authTab, setAuthTab, login, signup } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('freelancer')
  const [error, setError] = useState('')

  if (!isAuthModalOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (authTab === 'signup') {
      if (!name.trim() || !email.trim() || !password) {
        setError('Please fill in all fields.')
        return
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.')
        return
      }
      const res = signup(name, email, password, role)
      if (!res.success) {
        setError(res.message)
      } else {
        setName('')
        setEmail('')
        setPassword('')
        setRole('freelancer')
      }
    } else {
      if (!email.trim() || !password) {
        setError('Please fill in all fields.')
        return
      }
      const res = login(email, password)
      if (!res.success) {
        setError(res.message)
      } else {
        setEmail('')
        setPassword('')
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-black border border-ghost-white rounded-[10px] p-6 shadow-2xl space-y-6">
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex border-b border-zinc-800 pb-3">
          <button
            onClick={() => { setAuthTab('login'); setError(''); }}
            className={`flex-1 text-center font-heading font-semibold text-sm pb-2 transition ${
              authTab === 'login' ? 'text-white border-b-2 border-ghost-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Log in
          </button>
          <button
            onClick={() => { setAuthTab('signup'); setError(''); }}
            className={`flex-1 text-center font-heading font-semibold text-sm pb-2 transition ${
              authTab === 'signup' ? 'text-white border-b-2 border-ghost-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Sign up
          </button>
        </div>

        <div>
          <h2 className="text-xl font-heading font-semibold text-white">
            {authTab === 'signup' ? 'Create an account' : 'Welcome back'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {authTab === 'signup' 
              ? 'Select your role and create your free account.'
              : 'Log in to access your ScopeLocker services.'}
          </p>
        </div>

        {error && (
          <div className="p-3 bg-neutral-900 border border-ghost-white rounded-[10px] text-xs text-white">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {authTab === 'signup' && (
            <>
              <div className="space-y-1.5">
                <label className="block text-xs text-zinc-400">Select your account type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('freelancer')}
                    className={`flex flex-col items-center justify-center p-3 border rounded-[10px] text-center transition ${
                      role === 'freelancer' ? 'bg-white text-black border-ghost-white' : 'bg-black text-zinc-400 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <Briefcase className="w-5 h-5 mb-1" />
                    <span className="font-heading font-semibold text-xs">Freelancer</span>
                    <span className="text-[10px] opacity-80 mt-0.5">Full access & custom cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('client')}
                    className={`flex flex-col items-center justify-center p-3 border rounded-[10px] text-center transition ${
                      role === 'client' ? 'bg-white text-black border-ghost-white' : 'bg-black text-zinc-400 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <UserCheck className="w-5 h-5 mb-1" />
                    <span className="font-heading font-semibold text-xs">Client</span>
                    <span className="text-[10px] opacity-80 mt-0.5">Contract Builder access</span>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs text-zinc-400">Full name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-black border border-ghost-white rounded-[10px] pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs text-zinc-400">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-black border border-ghost-white rounded-[10px] pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs text-zinc-400">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-ghost-white rounded-[10px] pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="hk-button w-full mt-2"
          >
            <span className="hk-button-inner">
              {authTab === 'signup' ? `Create ${role} account` : 'Log in'}
            </span>
          </button>
        </form>
      </div>
    </div>
  )
}
