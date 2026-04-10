'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SettingsPage() {
  const [isExporting, setIsExporting] = useState(false)
  const [exportFormat, setExportFormat] = useState<'json' | 'csv'>('json')
  const [seedStatus, setSeedStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const response = await fetch(`/api/export?format=${exportFormat}`)
      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `ig-analytics-export.${exportFormat}`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      a.remove()
    } catch (error) {
      console.error('Export failed:', error)
      alert('Export failed. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const handleSeedData = async () => {
    setSeedStatus('loading')
    try {
      const response = await fetch('/api/media/seed', { method: 'POST' })
      if (!response.ok) throw new Error('Seed failed')
      setSeedStatus('success')
      setTimeout(() => setSeedStatus('idle'), 3000)
    } catch (error) {
      console.error('Seed failed:', error)
      setSeedStatus('error')
      setTimeout(() => setSeedStatus('idle'), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="group flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4a574] to-[#b8956a] flex items-center justify-center">
              <span className="text-[#0a0a0a] font-bold text-sm">IG</span>
            </div>
            <span className="font-playfair text-xl tracking-tight">Analytics</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/dashboard" className="text-sm text-white/60 hover:text-white transition-colors">
              Dashboard
            </Link>
            <span className="text-sm text-[#d4a574]">Settings</span>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="font-playfair text-4xl mb-2">Settings</h1>
        <p className="text-white/50 mb-12">Manage your Instagram connection and export data</p>

        {/* Instagram Connection */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#d4a574]/20 flex items-center justify-center text-[#d4a574] text-sm">1</span>
            Instagram Connection
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/80 mb-2">Connect your Instagram Professional account</p>
                <p className="text-white/40 text-sm">Required to automatically sync your videos and metrics</p>
              </div>
              <button
                className="px-6 py-3 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] rounded-xl font-medium
                         hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
                disabled
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                </svg>
                Connect Instagram
              </button>
            </div>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-white/40 text-sm">
                <span className="text-[#d4a574]">Note:</span> Instagram integration is planned for Phase 2.
                For now, use the seed data feature below to populate sample videos.
              </p>
            </div>
          </div>
        </section>

        {/* Data Management */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#d4a574]/20 flex items-center justify-center text-[#d4a574] text-sm">2</span>
            Data Management
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
            {/* Seed Data */}
            <div className="flex items-start justify-between pb-6 border-b border-white/10">
              <div>
                <p className="text-white/80 mb-2">Seed Sample Data</p>
                <p className="text-white/40 text-sm">Populate the database with sample videos for testing</p>
              </div>
              <button
                onClick={handleSeedData}
                disabled={seedStatus === 'loading'}
                className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2
                  ${seedStatus === 'success'
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : seedStatus === 'error'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-[#d4a574]/20 text-[#d4a574] border border-[#d4a574]/30 hover:bg-[#d4a574]/30'
                  }`}
              >
                {seedStatus === 'loading' && (
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                )}
                {seedStatus === 'success' && (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {seedStatus === 'error' && (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {seedStatus === 'idle' && 'Seed Data'}
                {seedStatus === 'loading' && 'Seeding...'}
                {seedStatus === 'success' && 'Done!'}
                {seedStatus === 'error' && 'Failed'}
              </button>
            </div>

            {/* Sync (disabled for MVP) */}
            <div className="flex items-start justify-between opacity-50">
              <div>
                <p className="text-white/80 mb-2">Sync Media & Metrics</p>
                <p className="text-white/40 text-sm">Fetch latest videos and metrics from Instagram</p>
              </div>
              <button
                disabled
                className="px-6 py-3 bg-white/10 rounded-xl font-medium text-white/50 cursor-not-allowed"
              >
                Sync Now
              </button>
            </div>
          </div>
        </section>

        {/* Export */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#d4a574]/20 flex items-center justify-center text-[#d4a574] text-sm">3</span>
            Export Data
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-white/80 mb-6">Export all videos, metrics, and notes for analysis or backup</p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-white/50 text-sm">Format:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setExportFormat('json')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${exportFormat === 'json'
                      ? 'bg-[#d4a574] text-[#0a0a0a]'
                      : 'bg-white/10 text-white/60 hover:bg-white/15'
                    }`}
                >
                  JSON
                </button>
                <button
                  onClick={() => setExportFormat('csv')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${exportFormat === 'csv'
                      ? 'bg-[#d4a574] text-[#0a0a0a]'
                      : 'bg-white/10 text-white/60 hover:bg-white/15'
                    }`}
                >
                  CSV
                </button>
              </div>
            </div>

            <button
              onClick={handleExport}
              disabled={isExporting}
              className="px-8 py-3 bg-[#d4a574] text-[#0a0a0a] rounded-xl font-medium
                       hover:bg-[#c49564] transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {isExporting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Exporting...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Export
                </>
              )}
            </button>
          </div>
        </section>

        {/* Database Info */}
        <section>
          <h2 className="font-playfair text-2xl mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#d4a574]/20 flex items-center justify-center text-[#d4a574] text-sm">4</span>
            Database Setup
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-white/80 mb-4">Supabase Configuration</p>
            <div className="bg-[#0a0a0a] rounded-xl p-4 font-mono text-sm">
              <p className="text-white/40 mb-2"># Required environment variables:</p>
              <p className="text-[#d4a574]">NEXT_PUBLIC_SUPABASE_URL=<span className="text-white/50">your-project-url</span></p>
              <p className="text-[#d4a574]">NEXT_PUBLIC_SUPABASE_ANON_KEY=<span className="text-white/50">your-anon-key</span></p>
              <p className="text-[#d4a574]">SUPABASE_SERVICE_ROLE_KEY=<span className="text-white/50">your-service-key</span></p>
            </div>
            <p className="text-white/40 text-sm mt-4">
              Run the SQL schema in <code className="text-[#d4a574]">supabase/schema.sql</code> in your Supabase SQL Editor
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
