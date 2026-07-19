"use client"

import Link from 'next/link'
import { Shield, FileText, Sparkles, Clock, Coins, ExternalLink, Zap, Lock, CheckCircle } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function LandingPage() {
  const { user } = useAuth()
  const isClient = user && user.role === 'client'

  return (
    <div className="flex flex-col gap-16 w-full pb-16">
      <section className="text-center max-w-4xl mx-auto py-12 space-y-6 select-none">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-950 border border-ghost-white rounded-full text-xs font-semibold text-zinc-400">
          <Zap className="w-3.5 h-3.5 text-white" />
          <span>Built for the Monad ecosystem</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-heading font-semibold tracking-tight text-white leading-tight">
          Lock your project scope permanently onchain
        </h1>
        <p className="text-base sm:text-lg font-sans font-normal text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Say goodbye to scope disputes. ScopeLocker helps freelancers and clients align on deliverables, calculate budget estimates, and secure agreements on the Monad ledger.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          {!isClient && (
            <Link href="/scopelocker" className="hk-button">
              <span className="hk-button-inner">
                Launch ScopeLocker
              </span>
            </Link>
          )}
          <Link href="/contract" className="hk-button">
            <span className="hk-button-inner">
              Draft project contract
            </span>
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col items-center text-center space-y-2 select-none">
          <h2 className="text-2xl font-heading font-semibold text-white">How ScopeLocker protects you</h2>
          <p className="text-sm font-sans font-normal text-zinc-400 max-w-md">Four specialized layers built to make scope disputes physically impossible.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-black border border-ghost-white rounded-[10px] p-8 flex flex-col justify-between h-[320px] transition hover:border-white/50">
            <div className="space-y-4">
              <div className="p-3 bg-white text-black w-fit rounded-[10px]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white">Interactive scope builder</h3>
              <p className="text-sm font-sans font-normal text-zinc-400 leading-relaxed max-w-xl">
                Allow clients to construct their own project parameters. By selecting deliverables from a pre-defined catalog of features, budgets and working days are instantly tallied in real-time. No assumptions, no misunderstandings.
              </p>
            </div>
            <div className="flex items-center gap-6 text-xs font-mono text-zinc-500 pt-4 border-t border-zinc-900">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Live calculations</span>
              <span className="flex items-center gap-1.5"><Coins className="w-3.5 h-3.5" /> Direct pricing models</span>
            </div>
          </div>

          <div className="bg-black border border-ghost-white rounded-[10px] p-8 flex flex-col justify-between h-[320px] transition hover:border-white/50">
            <div className="space-y-4">
              <div className="p-3 bg-white text-black w-fit rounded-[10px]">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white">Monad ledger vault</h3>
              <p className="text-sm font-sans font-normal text-zinc-400 leading-relaxed">
                Hash finalized scopes and register them directly to the Monad Testnet ledger. Monad’s parallel execution ensures timestamped proofs are committed instantly with sub-penny fees.
              </p>
            </div>
            {!isClient ? (
              <Link href="/scopelocker" className="text-xs font-semibold text-white underline hover:opacity-80 flex items-center gap-1">
                Start building <ExternalLink className="w-3 h-3" />
              </Link>
            ) : (
              <Link href="/contract" className="text-xs font-semibold text-white underline hover:opacity-80 flex items-center gap-1">
                Draft contract <ExternalLink className="w-3 h-3" />
              </Link>
            )}
          </div>

          <div className="bg-black border border-ghost-white rounded-[10px] p-8 flex flex-col justify-between h-[320px] transition hover:border-white/50">
            <div className="space-y-4">
              <div className="p-3 bg-white text-black w-fit rounded-[10px]">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white">Bespoke contract generator</h3>
              <p className="text-sm font-sans font-normal text-zinc-400 leading-relaxed">
                Quickly customize legally-sound, project-specific agreements. Generate timelines, payment clauses, and custom revisions policies into structured document formats.
              </p>
            </div>
            <Link href="/contract" className="text-xs font-semibold text-white underline hover:opacity-80 flex items-center gap-1">
              Draft contract <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div className="md:col-span-2 bg-black border border-ghost-white rounded-[10px] p-8 flex flex-col justify-between h-[320px] transition hover:border-white/50">
            <div className="space-y-4">
              <div className="p-3 bg-white text-black w-fit rounded-[10px]">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-white">Client-signed PDF exports</h3>
              <p className="text-sm font-sans font-normal text-zinc-400 leading-relaxed max-w-xl">
                Compile project details, pricing structures, and cryptographic Monad transaction hashes directly into downloadable PDF agreements. A single source of truth signed digitally by the blockchain ledger.
              </p>
            </div>
            <div className="flex items-center gap-6 text-xs font-mono text-zinc-500 pt-4 border-t border-zinc-900">
              <span>✓ Cryptographic hashes included</span>
              <span>✓ Valid for court and legal references</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 border border-ghost-white rounded-[10px] p-8 md:p-12 text-center space-y-6 select-none">
        <h2 className="text-3xl font-heading font-semibold text-white">Ready to secure your next project?</h2>
        <p className="text-sm font-sans font-normal text-zinc-400 max-w-lg mx-auto leading-relaxed">
          Connect your wallet, configure your milestones, and build immutable records that stand up to audit or disagreement.
        </p>
        <div className="flex justify-center pt-2">
          {!isClient ? (
            <Link href="/scopelocker" className="hk-button">
              <span className="hk-button-inner">
                Open ScopeLocker
              </span>
            </Link>
          ) : (
            <Link href="/contract" className="hk-button">
              <span className="hk-button-inner">
                Open Contract Builder
              </span>
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}
