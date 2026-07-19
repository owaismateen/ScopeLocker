"use client"

import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

const DEFAULT_SERVICES = [
  { id: 'auth', name: 'User Authentication', desc: 'Secure email/password, OAuth, and multi-factor authorization setup.', days: 5, price: 1500 },
  { id: 'ecommerce', name: 'E-commerce Catalog', desc: 'Dynamic product catalog, shopping cart, and transactional logic.', days: 10, price: 4000 },
  { id: 'payment', name: 'Payment Gateway', desc: 'Stripe, PayPal, and credit card processor integrations.', days: 4, price: 1200 },
  { id: 'cms', name: 'Content Management System', desc: 'Custom CMS dashboard for simple text, image, and page editing.', days: 7, price: 2500 },
  { id: 'i18n', name: 'Multi-language Support', desc: 'Internationalization (i18n) engine for localized page content.', days: 5, price: 1800 },
  { id: 'bento', name: 'Bento Grid Dashboard', desc: 'A visually stunning grid layout designed for high-density information.', days: 6, price: 2000 },
  { id: 'darkmode', name: 'Dark Mode & Theming', desc: 'System-adaptive custom CSS variables custom design configurations.', days: 2, price: 800 },
  { id: 'notifications', name: 'Real-Time Notifications', desc: 'WebSocket notifications, browser push alerts, and badge highlights.', days: 5, price: 1600 },
  { id: 'analytics', name: 'Analytics Dashboard', desc: 'Interactive charts and aggregated user metrics tracking.', days: 8, price: 3200 }
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [services, setServices] = useState(DEFAULT_SERVICES)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authTab, setAuthTab] = useState('login')
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedUser = localStorage.getItem('scopelocker_current_user')
        if (savedUser) {
          setUser(JSON.parse(savedUser))
        }

        const savedServices = localStorage.getItem('scopelocker_services')
        if (savedServices) {
          setServices(JSON.parse(savedServices))
        } else {
          localStorage.setItem('scopelocker_services', JSON.stringify(DEFAULT_SERVICES))
        }
      } catch (err) {
        console.error('Failed to initialize session or services', err)
      } finally {
        setIsInitialized(true)
      }
    }
  }, [])

  const signup = (name, email, password, role = 'freelancer') => {
    if (typeof window === 'undefined') return { success: false, message: 'Browser storage unavailable' }
    try {
      const existingUsersRaw = localStorage.getItem('scopelocker_users')
      const users = existingUsersRaw ? JSON.parse(existingUsersRaw) : []
      
      const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase())
      if (userExists) {
        return { success: false, message: 'An account with this email already exists.' }
      }

      const newUser = {
        name,
        email: email.toLowerCase(),
        password,
        role,
        createdAt: new Date().toISOString()
      }

      users.push(newUser)
      localStorage.setItem('scopelocker_users', JSON.stringify(users))
      localStorage.setItem('scopelocker_current_user', JSON.stringify(newUser))
      setUser(newUser)
      setIsAuthModalOpen(false)
      return { success: true }
    } catch (err) {
      return { success: false, message: 'Failed to create account.' }
    }
  }

  const login = (email, password) => {
    if (typeof window === 'undefined') return { success: false, message: 'Browser storage unavailable' }
    try {
      const existingUsersRaw = localStorage.getItem('scopelocker_users')
      const users = existingUsersRaw ? JSON.parse(existingUsersRaw) : []
      
      const foundUser = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      )

      if (!foundUser) {
        return { success: false, message: 'Invalid email or password.' }
      }

      localStorage.setItem('scopelocker_current_user', JSON.stringify(foundUser))
      setUser(foundUser)
      setIsAuthModalOpen(false)
      return { success: true }
    } catch (err) {
      return { success: false, message: 'Failed to log in.' }
    }
  }

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('scopelocker_current_user')
    }
    setUser(null)
  }

  const addService = (newService) => {
    const serviceObj = {
      id: 'srv-' + Date.now(),
      name: newService.name,
      desc: newService.desc,
      days: Number(newService.days),
      price: Number(newService.price)
    }
    const updated = [...services, serviceObj]
    setServices(updated)
    if (typeof window !== 'undefined') {
      localStorage.setItem('scopelocker_services', JSON.stringify(updated))
    }
  }

  const updateService = (id, updatedService) => {
    const updated = services.map(s => s.id === id ? {
      ...s,
      name: updatedService.name,
      desc: updatedService.desc,
      days: Number(updatedService.days),
      price: Number(updatedService.price)
    } : s)
    setServices(updated)
    if (typeof window !== 'undefined') {
      localStorage.setItem('scopelocker_services', JSON.stringify(updated))
    }
  }

  const deleteService = (id) => {
    const updated = services.filter(s => s.id !== id)
    setServices(updated)
    if (typeof window !== 'undefined') {
      localStorage.setItem('scopelocker_services', JSON.stringify(updated))
    }
  }

  const resetServices = () => {
    setServices(DEFAULT_SERVICES)
    if (typeof window !== 'undefined') {
      localStorage.setItem('scopelocker_services', JSON.stringify(DEFAULT_SERVICES))
    }
  }

  const encodeScopeData = (customServices) => {
    try {
      const payload = {
        services: customServices || services,
        freelancerName: user?.name || 'Freelancer',
        freelancerEmail: user?.email || '',
        createdAt: new Date().toISOString()
      }
      const jsonStr = JSON.stringify(payload)
      const encoded = btoa(encodeURIComponent(jsonStr))
      return encoded
    } catch (err) {
      return null
    }
  }

  const decodeScopeData = (encodedPayload) => {
    if (!encodedPayload) return null
    try {
      const jsonStr = decodeURIComponent(atob(encodedPayload))
      const data = JSON.parse(jsonStr)
      return data
    } catch (err) {
      try {
        const raw = localStorage.getItem('scopelocker_saved_scopes')
        if (raw) {
          const savedMap = JSON.parse(raw)
          return savedMap[encodedPayload] || null
        }
      } catch (localErr) {
        return null
      }
      return null
    }
  }

  const saveSharedScope = (customScopeData) => {
    return encodeScopeData(customScopeData?.services || services)
  }

  const getSharedScope = (scopeParam) => {
    return decodeScopeData(scopeParam)
  }

  const openAuthModal = (tab = 'login') => {
    setAuthTab(tab)
    setIsAuthModalOpen(true)
  }

  const closeAuthModal = () => {
    setIsAuthModalOpen(false)
  }

  return (
    <AuthContext.Provider value={{
      user,
      services,
      isInitialized,
      isAuthModalOpen,
      authTab,
      openAuthModal,
      closeAuthModal,
      setAuthTab,
      signup,
      login,
      logout,
      addService,
      updateService,
      deleteService,
      resetServices,
      saveSharedScope,
      getSharedScope
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
