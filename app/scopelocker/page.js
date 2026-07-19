"use client"

import { useState, useEffect } from 'react'
import { Wallet, Shield, Check, Clock, Coins, Download, ExternalLink, Sparkles, User, Laptop, Globe, Moon, Bell, BarChart2, Layers, Lock, Plus, Trash2, Edit3, X, RefreshCw, FileText, Share2, Copy, CheckCircle2 } from 'lucide-react'
import { ethers } from 'ethers'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'

const ICON_MAP = {
  auth: Shield,
  ecommerce: Laptop,
  payment: Coins,
  cms: FileText,
  i18n: Globe,
  bento: Layers,
  darkmode: Moon,
  notifications: Bell,
  analytics: BarChart2
}

const CONTRACT_ABI = [
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "locker",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "bytes32",
        "name": "briefHash",
        "type": "bytes32"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "BriefLocked",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "bytes32",
        "name": "briefHash",
        "type": "bytes32"
      }
    ],
    "name": "isLocked",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "bytes32",
        "name": "briefHash",
        "type": "bytes32"
      }
    ],
    "name": "lockBrief",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "bytes32",
        "name": "",
        "type": "bytes32"
      }
    ],
    "name": "lockedBriefs",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
]

export default function Home() {
  const { user, services, isInitialized, openAuthModal, addService, updateService, deleteService, resetServices, saveSharedScope, getSharedScope } = useAuth()

  const [activeScopeId, setActiveScopeId] = useState(null)
  const [loadedScopeData, setLoadedScopeData] = useState(null)

  const [clientName, setClientName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [overview, setOverview] = useState('')
  const [selectedFeatures, setSelectedFeatures] = useState([])
  const [account, setAccount] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const [isLocking, setIsLocking] = useState(false)
  const [txHash, setTxHash] = useState('')
  const [briefHash, setBriefHash] = useState('')
  const [error, setError] = useState('')
  const [lockedSuccess, setLockedSuccess] = useState(false)
  const [modeMessage, setModeMessage] = useState('')

  const [isManagerOpen, setIsManagerOpen] = useState(false)
  const [editingServiceId, setEditingServiceId] = useState(null)
  const [serviceName, setServiceName] = useState('')
  const [serviceDesc, setServiceDesc] = useState('')
  const [serviceDays, setServiceDays] = useState('')
  const [servicePrice, setServicePrice] = useState('')

  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [generatedLink, setGeneratedLink] = useState('')
  const [copied, setCopied] = useState(false)

  const contractAddress = process.env.NEXT_PUBLIC_SCOPE_LOCKER_ADDRESS
  const rpcUrl = process.env.NEXT_PUBLIC_MONAD_RPC_URL || 'https://testnet-rpc.monad.xyz'

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const dataParam = params.get('data') || params.get('scopeId')
      if (dataParam) {
        setActiveScopeId(dataParam)
        const shared = getSharedScope(dataParam)
        if (shared) {
          setLoadedScopeData(shared)
        }
      }

      if (window.ethereum) {
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length > 0) {
            setAccount(accounts[0])
          } else {
            setAccount('')
          }
        })
      }
    }
  }, [])

  const currentServicesList = loadedScopeData?.services || services

  if (isInitialized && !user && !activeScopeId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 border border-ghost-white rounded-[10px] bg-black max-w-2xl mx-auto space-y-6 select-none my-12">
        <div className="p-4 bg-white text-black rounded-[10px]">
          <Lock className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-semibold text-white">Authentication required</h1>
          <p className="text-sm font-sans font-normal text-zinc-400 max-w-md mx-auto">
            Please log in or create a free account to build project scopes and seal briefs on Monad.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button onClick={() => openAuthModal('login')} className="hk-button">
            <span className="hk-button-inner">Log in</span>
          </button>
          <button onClick={() => openAuthModal('signup')} className="hk-button">
            <span className="hk-button-inner">Create free account</span>
          </button>
        </div>
      </div>
    )
  }

  if (isInitialized && user && user.role === 'client' && !activeScopeId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 border border-ghost-white rounded-[10px] bg-black max-w-2xl mx-auto space-y-6 select-none my-12">
        <div className="p-4 bg-white text-black rounded-[10px]">
          <Shield className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-semibold text-white">Client access restricted</h1>
          <p className="text-sm font-sans font-normal text-zinc-400 max-w-md mx-auto">
            ScopeLocker studio is reserved for freelancers to build custom scope packages. As a Client, you can draft agreements using the Contract Builder.
          </p>
        </div>
        <Link href="/contract" className="hk-button">
          <span className="hk-button-inner">
            Open Contract Builder
          </span>
        </Link>
      </div>
    )
  }

  const toggleFeature = (id) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(fId => fId !== id))
    } else {
      setSelectedFeatures([...selectedFeatures, id])
    }
  }

  const connectWallet = async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      setError('MetaMask not detected. Please install MetaMask to lock briefs on Monad.')
      return
    }
    setIsConnecting(true)
    setError('')
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      setAccount(accounts[0])
      
      const network = await provider.getNetwork()
      if (network.chainId !== 10143n) {
        try {
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: '0x279f' }]
          })
        } catch (switchError) {
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [{
                chainId: '0x279f',
                chainName: 'Monad Testnet',
                rpcUrls: [rpcUrl],
                nativeCurrency: { name: 'MON', symbol: 'MON', decimals: 18 },
                blockExplorerUrls: ['https://testnet.monadexplorer.com']
              }]
            })
          } else {
            throw switchError
          }
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to connect wallet.')
    } finally {
      setIsConnecting(false)
    }
  }

  const totalCost = selectedFeatures.reduce((sum, id) => {
    const feature = currentServicesList.find(f => f.id === id)
    return sum + (feature ? Number(feature.price) : 0)
  }, 0)

  const totalDays = selectedFeatures.reduce((sum, id) => {
    const feature = currentServicesList.find(f => f.id === id)
    return sum + (feature ? Number(feature.days) : 0)
  }, 0)

  const calculateTimeline = (days) => {
    const weeks = Math.floor(days / 5)
    const remainingDays = days % 5
    if (weeks === 0) return `${remainingDays} days`
    if (remainingDays === 0) return `${weeks} weeks`
    return `${weeks} weeks ${remainingDays} days`
  }

  const generateBriefHash = () => {
    const data = JSON.stringify({
      clientName,
      companyName,
      overview,
      features: selectedFeatures,
      cost: totalCost,
      days: totalDays
    })
    return ethers.keccak256(ethers.toUtf8Bytes(data))
  }

  const lockBriefOnChain = async () => {
    setError('')
    if (!clientName || !companyName || !overview) {
      setError('Please fill in all client details before locking the scope.')
      return
    }
    if (selectedFeatures.length === 0) {
      setError('Please select at least one feature to build a project scope.')
      return
    }
    if (!account) {
      setError('Please connect your wallet first.')
      return
    }

    setIsLocking(true)
    const hash = generateBriefHash()
    setBriefHash(hash)

    if (!contractAddress) {
      setTimeout(() => {
        setTxHash('0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''))
        setLockedSuccess(true)
        setModeMessage('Brief registered locally (Demo Mode - Contract Address is missing).')
        setIsLocking(false)
      }, 2000)
      return
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(contractAddress, CONTRACT_ABI, signer)
      const tx = await contract.lockBrief(hash)
      const receipt = await tx.wait()
      setTxHash(receipt.hash)
      setLockedSuccess(true)
      setModeMessage('Brief permanently registered on Monad Testnet.')
    } catch (err) {
      setError(err.message || 'Transaction failed.')
    } finally {
      setIsLocking(false)
    }
  }

  const downloadPDF = async () => {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()
    doc.setFillColor(0, 0, 0)
    doc.rect(0, 0, 210, 38, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(22)
    doc.text('ScopeLocker // Project Brief', 15, 24)
    
    doc.setTextColor(0, 0, 0)
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Client Information', 15, 52)
    doc.setDrawColor(0, 0, 0)
    doc.setLineWidth(0.5)
    doc.line(15, 55, 195, 55)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(`Client Name: ${clientName}`, 15, 63)
    doc.text(`Company Name: ${companyName}`, 15, 70)
    doc.text(`Timestamp: ${new Date().toUTCString()}`, 15, 77)
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Project Overview', 15, 90)
    doc.line(15, 93, 195, 93)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    const splitOverview = doc.splitTextToSize(overview, 180)
    doc.text(splitOverview, 15, 100)
    
    const startY = 100 + (splitOverview.length * 5) + 10
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Selected Features & Deliverables', 15, startY)
    doc.line(15, startY + 3, 195, startY + 3)
    
    let currentY = startY + 10
    selectedFeatures.forEach((fId) => {
      const feat = currentServicesList.find(f => f.id === fId)
      if (feat) {
        if (currentY > 260) {
          doc.addPage()
          currentY = 20
        }
        doc.setFont('Helvetica', 'bold')
        doc.setFontSize(10)
        doc.text(`${feat.name} (${calculateTimeline(feat.days)})`, 15, currentY)
        doc.setFont('Helvetica', 'normal')
        doc.text(`$${Number(feat.price).toLocaleString()}`, 195, currentY, { align: 'right' })
        
        doc.setFontSize(9)
        doc.setTextColor(80, 80, 80)
        doc.text(feat.desc, 15, currentY + 5)
        doc.setTextColor(0, 0, 0)
        currentY += 12
      }
    })
    
    if (currentY > 220) {
      doc.addPage()
      currentY = 20
    }
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Scope Agreement Lock Receipt', 15, currentY + 5)
    doc.line(15, currentY + 8, 195, currentY + 8)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(`Total Budget: $${totalCost.toLocaleString()}`, 15, currentY + 16)
    doc.text(`Total Timeline: ${calculateTimeline(totalDays)} (${totalDays} working days)`, 15, currentY + 23)
    
    doc.text(`Brief Cryptographic Hash (Keccak256):`, 15, currentY + 32)
    doc.setFont('Courier', 'bold')
    doc.setFontSize(9)
    doc.text(briefHash, 15, currentY + 38)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(`Transaction Hash:`, 15, currentY + 47)
    doc.setFont('Courier', 'bold')
    doc.setFontSize(9)
    doc.text(txHash, 15, currentY + 53)
    
    const safeClientName = companyName
      ? companyName.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
      : 'project-brief'
    doc.save(`brief-${safeClientName}.pdf`)
  }

  const handleCreateClientLink = () => {
    const encoded = saveSharedScope({ services: currentServicesList })
    if (encoded && typeof window !== 'undefined') {
      const fullUrl = `${window.location.origin}/scopelocker?data=${encoded}`
      setGeneratedLink(fullUrl)
      setShareModalOpen(true)
    }
  }

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generatedLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const handleSaveService = (e) => {
    e.preventDefault()
    if (!serviceName || !serviceDesc || !serviceDays || !servicePrice) return

    if (editingServiceId) {
      updateService(editingServiceId, {
        name: serviceName,
        desc: serviceDesc,
        days: serviceDays,
        price: servicePrice
      })
    } else {
      addService({
        name: serviceName,
        desc: serviceDesc,
        days: serviceDays,
        price: servicePrice
      })
    }

    setEditingServiceId(null)
    setServiceName('')
    setServiceDesc('')
    setServiceDays('')
    setServicePrice('')
  }

  const handleEditClick = (srv) => {
    setEditingServiceId(srv.id)
    setServiceName(srv.name)
    setServiceDesc(srv.desc)
    setServiceDays(srv.days)
    setServicePrice(srv.price)
  }

  const handleCancelEdit = () => {
    setEditingServiceId(null)
    setServiceName('')
    setServiceDesc('')
    setServiceDays('')
    setServicePrice('')
  }

  const isFreelancerEditing = !activeScopeId

  return (
    <div className="flex flex-col gap-12 w-full pb-16">
      <div className="flex flex-col md:flex-row justify-between items-center border border-ghost-white rounded-[10px] bg-black p-8 gap-6 select-none">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white text-black border border-ghost-white rounded-[10px]">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-heading font-semibold tracking-tight text-white">
              {isFreelancerEditing ? 'Freelancer Scope Studio' : 'Client Scope Agreement'}
            </h1>
            <p className="text-xs font-sans font-normal tracking-wide text-zinc-400 mt-0.5">
              {isFreelancerEditing
                ? 'Customize your services and generate shareable client links'
                : `Configured by ${loadedScopeData?.freelancerName || 'your Freelancer'}`}
            </p>
          </div>
        </div>

        {!isFreelancerEditing && (
          <div className="flex items-center gap-4">
            {account ? (
              <div className="flex items-center gap-3 bg-neutral-900 border border-ghost-white rounded-[10px] px-4 py-2.5">
                <span className="w-3 h-3 rounded-full bg-white animate-pulse"></span>
                <span className="font-mono text-sm text-white font-normal">
                  {account.substring(0, 6)}...{account.substring(account.length - 4)}
                </span>
                <span className="text-xs font-heading font-semibold text-black bg-white px-2 py-0.5">Monad</span>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isConnecting}
                className="hk-button"
              >
                <span className="hk-button-inner">
                  <Wallet className="w-5 h-5" />
                  {isConnecting ? 'Connecting...' : 'Connect wallet'}
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {!isFreelancerEditing && (
            <section className="bg-black p-8 border border-ghost-white rounded-[10px] space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-ghost-white">
                <User className="w-6 h-6 text-white" />
                <h2 className="text-xl font-heading font-semibold tracking-wide text-white">Client details</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="client-name" className="block text-xs font-sans font-normal text-zinc-400">Client name</label>
                  <input
                    id="client-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company-name" className="block text-xs font-sans font-normal text-zinc-400">Company name</label>
                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Enter company name"
                    className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="project-overview" className="block text-xs font-sans font-normal text-zinc-400">Project overview</label>
                <textarea
                  id="project-overview"
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  placeholder="Outline the core objective, targets, and scope boundaries of this project..."
                  rows={4}
                  className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none resize-none"
                />
              </div>
            </section>
          )}

          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ghost-white">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-white" />
                <h2 className="text-xl font-heading font-semibold tracking-wide text-white">
                  {isFreelancerEditing ? 'Configure service offerings' : 'Select project deliverables'}
                </h2>
              </div>

              {isFreelancerEditing && (
                <button
                  onClick={() => setIsManagerOpen(true)}
                  className="inline-flex items-center gap-2 bg-zinc-900 border border-ghost-white text-white text-xs font-semibold px-4 py-2 rounded-[10px] hover:bg-zinc-800 transition"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Add or edit service cards</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {currentServicesList.map((feature) => {
                const Icon = ICON_MAP[feature.id] || Sparkles
                const isSelected = selectedFeatures.includes(feature.id)
                return (
                  <button
                    key={feature.id}
                    onClick={() => toggleFeature(feature.id)}
                    className={`text-left bg-black p-5 border rounded-[10px] transition duration-200 cursor-pointer flex flex-col justify-between h-48 select-none ${
                      isSelected ? 'border-ghost-white' : 'border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <div className="w-full">
                      <div className="flex justify-between items-start mb-3">
                        <div className={`p-2 border rounded-[10px] ${isSelected ? 'bg-ghost-white text-black border-ghost-white' : 'bg-transparent text-zinc-400 border-zinc-800'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                          isSelected ? 'bg-ghost-white border-ghost-white text-black' : 'border-zinc-800 bg-transparent'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                      <h3 className="font-heading font-semibold text-sm text-white line-clamp-1">{feature.name}</h3>
                      <p className="font-sans font-normal text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{feature.desc}</p>
                    </div>
                    <div className="flex justify-between items-center w-full pt-3 border-t border-zinc-850 mt-auto">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-normal">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{feature.days}d</span>
                      </div>
                      <div className="text-xs text-white font-normal">
                        ${Number(feature.price).toLocaleString()}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-6 bg-black p-8 border border-ghost-white rounded-[10px] space-y-6">
            <h2 className="text-xl font-heading font-semibold tracking-wide text-white pb-4 border-b border-ghost-white">
              {isFreelancerEditing ? 'Studio summary' : 'Estimate summary'}
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-sans font-normal text-zinc-400">Total Services</span>
                <span className="text-sm font-sans font-normal text-white">{currentServicesList.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-sans font-normal text-zinc-400">Selected Features</span>
                <span className="text-sm font-sans font-normal text-white">{selectedFeatures.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-sans font-normal text-zinc-400">Timeline</span>
                <span className="text-sm font-sans font-normal text-white">{calculateTimeline(totalDays)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-sans font-normal text-zinc-400">Est. budget</span>
                <span className="text-2xl font-heading font-semibold text-white">${totalCost.toLocaleString()}</span>
              </div>
            </div>

            {isFreelancerEditing ? (
              <div className="pt-4 border-t border-ghost-white space-y-4">
                <button
                  onClick={handleCreateClientLink}
                  className="hk-button w-full"
                >
                  <span className="hk-button-inner">
                    <Share2 className="w-4 h-4" />
                    Save & Create Client Link
                  </span>
                </button>
              </div>
            ) : (
              <>
                {error && (
                  <div className="bg-neutral-900 text-white px-4 py-3 border border-ghost-white rounded-[10px] text-xs font-normal leading-relaxed">
                    {error}
                  </div>
                )}

                {lockedSuccess ? (
                  <div className="space-y-4 pt-4 border-t border-ghost-white">
                    <div className="flex items-center gap-2 bg-white text-black px-4 py-3 border border-ghost-white rounded-[10px] text-xs font-normal justify-center">
                      <span>🔒 Locked onchain</span>
                    </div>
                    <div className="bg-neutral-950 p-4 border border-ghost-white rounded-[10px] space-y-2">
                      <p className="text-[10px] font-sans font-normal text-zinc-400">Proof of lock</p>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-white text-[11px] truncate mr-2">{txHash}</span>
                        <a
                          href={`https://testnet.monadexplorer.com/tx/${txHash}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white hover:opacity-80"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                    <p className="text-[10px] text-center text-zinc-400 font-normal">{modeMessage}</p>
                    <button
                      onClick={downloadPDF}
                      className="hk-button w-full shadow"
                    >
                      <span className="hk-button-inner">
                        <Download className="w-4 h-4" />
                        Download PDF
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-ghost-white space-y-4">
                    {account ? (
                      <button
                        onClick={lockBriefOnChain}
                        disabled={isLocking}
                        className="hk-button w-full disabled:opacity-50"
                      >
                        <span className="hk-button-inner">
                          {isLocking ? (
                            <>
                              <span className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                              <span>Locking scope...</span>
                            </>
                          ) : (
                            <span>Lock scope & finalize</span>
                          )}
                        </span>
                      </button>
                    ) : (
                      <button
                        onClick={connectWallet}
                        className="hk-button w-full shadow"
                      >
                        <span className="hk-button-inner">
                          <Wallet className="w-5 h-5" />
                          Connect wallet
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {shareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-black border border-ghost-white rounded-[10px] p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-zinc-800">
              <h2 className="text-xl font-heading font-semibold text-white">Shareable Client Link</h2>
              <button
                onClick={() => setShareModalOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Send this link to your client. The URL contains your custom service cards encoded inside it, so it will work instantly across all browsers, mobile devices, and live Vercel deployments!
            </p>

            <div className="space-y-2">
              <label className="text-xs text-zinc-400">Shareable URL</label>
              <div className="flex items-center gap-2 bg-zinc-950 border border-ghost-white rounded-[10px] p-2.5">
                <input
                  type="text"
                  value={generatedLink}
                  readOnly
                  className="w-full bg-transparent text-xs font-mono text-white focus:outline-none"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 bg-white text-black font-heading font-semibold text-xs rounded-[6px] hover:bg-zinc-200 transition flex items-center gap-1.5 shrink-0"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <a
                href={generatedLink}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-white underline hover:opacity-80 flex items-center gap-1"
              >
                Preview Client Link <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {isManagerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-black border border-ghost-white rounded-[10px] p-6 shadow-2xl space-y-6 my-8">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-heading font-semibold text-white">Custom Service Cards Manager</h2>
                <p className="text-xs text-zinc-400 mt-0.5">Add, edit, or remove services offered to your clients.</p>
              </div>
              <button
                onClick={() => setIsManagerOpen(false)}
                className="p-2 text-zinc-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="bg-zinc-950 p-4 border border-ghost-white rounded-[10px] space-y-4">
              <h3 className="text-sm font-heading font-semibold text-white">
                {editingServiceId ? 'Edit Service Card' : 'Add New Service Card'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400">Service Name</label>
                  <input
                    type="text"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    placeholder="e.g. AI Chatbot Integration"
                    className="w-full bg-black border border-ghost-white rounded-[10px] px-3 py-2 text-sm text-white focus:outline-none"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400">Days</label>
                    <input
                      type="number"
                      value={serviceDays}
                      onChange={(e) => setServiceDays(e.target.value)}
                      placeholder="5"
                      className="w-full bg-black border border-ghost-white rounded-[10px] px-3 py-2 text-sm text-white focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400">Price ($)</label>
                    <input
                      type="number"
                      value={servicePrice}
                      onChange={(e) => setServicePrice(e.target.value)}
                      placeholder="2500"
                      className="w-full bg-black border border-ghost-white rounded-[10px] px-3 py-2 text-sm text-white focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Description</label>
                <textarea
                  value={serviceDesc}
                  onChange={(e) => setServiceDesc(e.target.value)}
                  placeholder="Outline what is included in this service..."
                  rows={2}
                  className="w-full bg-black border border-ghost-white rounded-[10px] px-3 py-2 text-sm text-white focus:outline-none resize-none"
                  required
                />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button type="submit" className="hk-button">
                  <span className="hk-button-inner">
                    {editingServiceId ? 'Update Card' : 'Add Card'}
                  </span>
                </button>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="text-xs text-zinc-400 hover:text-white px-3 py-2"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-heading font-semibold text-white">Your Service Cards ({services.length})</h3>
                <button
                  onClick={resetServices}
                  className="text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Reset to defaults
                </button>
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                {services.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex justify-between items-center p-3 bg-black border border-zinc-800 rounded-[10px]"
                  >
                    <div className="space-y-0.5 max-w-md">
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-semibold text-sm text-white">{srv.name}</span>
                        <span className="text-xs font-mono text-zinc-400">({srv.days}d • ${Number(srv.price).toLocaleString()})</span>
                      </div>
                      <p className="text-xs text-zinc-500 truncate">{srv.desc}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditClick(srv)}
                        className="p-1.5 text-zinc-400 hover:text-white transition"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteService(srv.id)}
                        className="p-1.5 text-zinc-400 hover:text-white transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
