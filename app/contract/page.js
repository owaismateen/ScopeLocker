"use client"

import { useState } from 'react'
import { FileText, Download, Lock } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function ContractPage() {
  const { user, isInitialized, openAuthModal } = useAuth()

  const [freelancerName, setFreelancerName] = useState('')
  const [clientName, setClientName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [scopeOfWork, setScopeOfWork] = useState('')
  const [paymentTerms, setPaymentTerms] = useState('')
  const [timeline, setTimeline] = useState('')
  const [revisionPolicy, setRevisionPolicy] = useState('')
  const [additionalTerms, setAdditionalTerms] = useState('')
  const [error, setError] = useState('')

  if (isInitialized && !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 border border-ghost-white rounded-[10px] bg-black max-w-2xl mx-auto space-y-6 select-none my-12">
        <div className="p-4 bg-white text-black rounded-[10px]">
          <Lock className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-semibold text-white">Authentication required</h1>
          <p className="text-sm font-sans font-normal text-zinc-400 max-w-md mx-auto">
            Please log in or create a free account to draft bespoke project contracts.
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

  const handleGeneratePDF = async () => {
    setError('')
    if (!freelancerName || !clientName || !projectDescription || !scopeOfWork || !paymentTerms || !timeline || !revisionPolicy) {
      setError('Please fill in all required contract fields before generating the document.')
      return
    }

    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()
    
    doc.setFillColor(0, 0, 0)
    doc.rect(0, 0, 210, 35, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(20)
    doc.text('Project Contract Agreement', 15, 22)
    
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(14)
    doc.text('1. Parties to the Agreement', 15, 50)
    doc.setDrawColor(0, 0, 0)
    doc.setLineWidth(0.5)
    doc.line(15, 53, 195, 53)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(`Freelancer / Business: ${freelancerName}`, 15, 61)
    doc.text(`Client / Company: ${clientName}`, 15, 68)
    doc.text(`Date of Agreement: ${new Date().toLocaleDateString()}`, 15, 75)
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('2. Project Description', 15, 88)
    doc.line(15, 91, 195, 91)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    const descLines = doc.splitTextToSize(projectDescription, 180)
    doc.text(descLines, 15, 97)
    
    let currentY = 97 + (descLines.length * 5) + 8
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('3. Scope of Work & Deliverables', 15, currentY)
    doc.line(15, currentY + 3, 195, currentY + 3)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    const scopeLines = doc.splitTextToSize(scopeOfWork, 180)
    doc.text(scopeLines, 15, currentY + 9)
    
    currentY = currentY + 9 + (scopeLines.length * 5) + 8
    
    if (currentY > 250) {
      doc.addPage()
      currentY = 20
    }
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('4. Payment Terms', 15, currentY)
    doc.line(15, currentY + 3, 195, currentY + 3)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    const payLines = doc.splitTextToSize(paymentTerms, 180)
    doc.text(payLines, 15, currentY + 9)
    
    currentY = currentY + 9 + (payLines.length * 5) + 8
    
    if (currentY > 250) {
      doc.addPage()
      currentY = 20
    }
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('5. Timeline & Deadlines', 15, currentY)
    doc.line(15, currentY + 3, 195, currentY + 3)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    const timeLines = doc.splitTextToSize(timeline, 180)
    doc.text(timeLines, 15, currentY + 9)
    
    currentY = currentY + 9 + (timeLines.length * 5) + 8
    
    if (currentY > 250) {
      doc.addPage()
      currentY = 20
    }
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('6. Revision Policy', 15, currentY)
    doc.line(15, currentY + 3, 195, currentY + 3)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    const revLines = doc.splitTextToSize(revisionPolicy, 180)
    doc.text(revLines, 15, currentY + 9)
    
    currentY = currentY + 9 + (revLines.length * 5) + 8
    
    if (additionalTerms) {
      if (currentY > 250) {
        doc.addPage()
        currentY = 20
      }
      
      doc.setFont('Helvetica', 'bold')
      doc.setFontSize(14)
      doc.text('7. Additional Terms & Conditions', 15, currentY)
      doc.line(15, currentY + 3, 195, currentY + 3)
      
      doc.setFont('Helvetica', 'normal')
      doc.setFontSize(10)
      const addLines = doc.splitTextToSize(additionalTerms, 180)
      doc.text(addLines, 15, currentY + 9)
      
      currentY = currentY + 9 + (addLines.length * 5) + 8
    }
    
    if (currentY > 230) {
      doc.addPage()
      currentY = 20
    }
    
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('8. Signatures', 15, currentY)
    doc.line(15, currentY + 3, 195, currentY + 3)
    
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(10)
    doc.text('By signing below, both parties accept and agree to all terms of this agreement.', 15, currentY + 10)
    
    doc.text('Freelancer Signature:', 15, currentY + 25)
    doc.line(15, currentY + 35, 90, currentY + 35)
    
    doc.text('Client Signature:', 115, currentY + 25)
    doc.line(115, currentY + 35, 190, currentY + 35)
    
    const safeClientName = clientName
      ? clientName.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
      : 'contract'
    doc.save(`contract-${safeClientName}.pdf`)
  }

  return (
    <div className="flex flex-col gap-12 w-full pb-16">
      <div className="flex items-center gap-4 border border-ghost-white rounded-[10px] bg-black p-8 select-none">
        <div className="p-3 bg-white text-black border border-ghost-white rounded-[10px]">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-heading font-semibold tracking-tight text-white">Contract builder</h1>
          <p className="text-xs font-sans font-normal tracking-wide text-zinc-400 mt-0.5">Generate client-freelancer agreements</p>
        </div>
      </div>

      <div className="bg-black p-8 border border-ghost-white rounded-[10px] space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="freelancer-name" className="block text-xs font-sans font-normal text-zinc-400">Freelancer / business name *</label>
            <input
              id="freelancer-name"
              type="text"
              value={freelancerName}
              onChange={(e) => setFreelancerName(e.target.value)}
              placeholder="e.g. John Doe Consulting"
              className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="client-contract-name" className="block text-xs font-sans font-normal text-zinc-400">Client / company name *</label>
            <input
              id="client-contract-name"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g. Acme Corp"
              className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contract-project-description" className="block text-xs font-sans font-normal text-zinc-400">Project description *</label>
          <textarea
            id="contract-project-description"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Provide a high-level summary of the project purpose..."
            rows={3}
            className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none resize-none"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contract-scope" className="block text-xs font-sans font-normal text-zinc-400">Scope of work *</label>
          <textarea
            id="contract-scope"
            value={scopeOfWork}
            onChange={(e) => setScopeOfWork(e.target.value)}
            placeholder="Detail all features, pages, systems, and items included in this agreement..."
            rows={5}
            className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="contract-payment" className="block text-xs font-sans font-normal text-zinc-400">Payment terms *</label>
            <input
              id="contract-payment"
              type="text"
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value)}
              placeholder="e.g. 50% upfront, 50% on completion"
              className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="contract-timeline" className="block text-xs font-sans font-normal text-zinc-400">Timeline / deadline *</label>
            <input
              id="contract-timeline"
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g. 4 Weeks from launch"
              className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contract-revisions" className="block text-xs font-sans font-normal text-zinc-400">Revision policy *</label>
          <input
            id="contract-revisions"
            type="text"
            value={revisionPolicy}
            onChange={(e) => setRevisionPolicy(e.target.value)}
            placeholder="e.g. Includes up to 2 rounds of minor feedback revisions"
            className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contract-additional" className="block text-xs font-sans font-normal text-zinc-400">Additional terms (Optional)</label>
          <textarea
            id="contract-additional"
            value={additionalTerms}
            onChange={(e) => setAdditionalTerms(e.target.value)}
            placeholder="Enter any custom clauses, IP transfer terms, or liability agreements..."
            rows={4}
            className="w-full bg-black border border-ghost-white rounded-[10px] text-white px-4 py-3 font-sans font-normal text-sm focus:outline-none resize-none"
          />
        </div>

        {error && (
          <div className="bg-neutral-900 text-white px-4 py-3 border border-ghost-white rounded-[10px] text-xs font-normal leading-relaxed">
            {error}
          </div>
        )}

        <div className="pt-4 border-t border-ghost-white flex justify-end">
          <button
            onClick={handleGeneratePDF}
            className="hk-button"
          >
            <span className="hk-button-inner">
              <Download className="w-5 h-5" />
              Generate contract PDF
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
