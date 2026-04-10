'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MediaWithMetrics } from '@/types/database'

type SortField = 'posted_at' | 'plays' | 'engagement_rate' | 'likes' | 'saves'
type SortDirection = 'asc' | 'desc'

function calculateKPIs(videos: MediaWithMetrics[]) {
  const totalVideos = videos.length
  if (totalVideos === 0) {
    return { totalVideos: 0, avgEngagementRate: '0.00', totalViews: '0' }
  }
  const avgEngagementRate = videos.reduce((sum, v) => sum + (v.engagement_rate || 0), 0) / totalVideos
  const totalViews = videos.reduce((sum, v) => sum + (v.plays || 0), 0)

  return {
    totalVideos,
    avgEngagementRate: avgEngagementRate.toFixed(2),
    totalViews: totalViews.toLocaleString(),
  }
}

export default function DashboardPage() {
  const [videos, setVideos] = useState<MediaWithMetrics[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [mediaTypeFilter, setMediaTypeFilter] = useState<string>('all')
  const [notesFilter, setNotesFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<SortField>('posted_at')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

  // Fetch videos from API
  useEffect(() => {
    async function fetchVideos() {
      try {
        setLoading(true)
        const response = await fetch('/api/media')
        if (!response.ok) {
          throw new Error('Failed to fetch media')
        }
        const result = await response.json()
        setVideos(result.data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load videos')
      } finally {
        setLoading(false)
      }
    }
    fetchVideos()
  }, [])

  // Calculate KPIs
  const kpis = useMemo(() => calculateKPIs(videos), [videos])

  // Filter and sort videos
  const filteredAndSortedVideos = useMemo(() => {
    let filtered = videos

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((video) =>
        video.caption?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Media type filter
    if (mediaTypeFilter !== 'all') {
      filtered = filtered.filter((video) => video.media_type === mediaTypeFilter)
    }

    // Notes filter
    if (notesFilter === 'with_notes') {
      filtered = filtered.filter((video) => video.has_notes)
    } else if (notesFilter === 'without_notes') {
      filtered = filtered.filter((video) => !video.has_notes)
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      let aVal: any = a[sortField]
      let bVal: any = b[sortField]

      // Handle null values
      if (aVal === null) aVal = 0
      if (bVal === null) bVal = 0

      if (sortField === 'posted_at') {
        aVal = new Date(aVal).getTime()
        bVal = new Date(bVal).getTime()
      }

      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1
      } else {
        return aVal < bVal ? 1 : -1
      }
    })

    return sorted
  }, [videos, searchQuery, mediaTypeFilter, notesFilter, sortField, sortDirection])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatNumber = (num: number | null) => {
    if (num === null) return '—'
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500 mx-auto mb-4"></div>
          <p className="font-dm-sans text-zinc-400">Loading videos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <p className="font-dm-sans text-red-400 mb-4">{error}</p>
          <p className="font-dm-sans text-zinc-500 text-sm">
            Make sure to sync your Instagram data first using POST /api/sync
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20">
      {/* Hero Section */}
      <div className="border-b border-zinc-800 bg-gradient-to-b from-black to-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h1 className="font-playfair text-5xl font-semibold text-zinc-100 mb-4">
            Video Analytics
          </h1>
          <p className="font-dm-sans text-lg text-zinc-400 max-w-2xl">
            Editorial insights into your Instagram content performance
          </p>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="border-b border-zinc-800 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group">
              <div className="text-sm font-dm-sans uppercase tracking-wider text-zinc-500 mb-2">
                Total Videos
              </div>
              <div className="font-playfair text-4xl font-semibold text-amber-500">
                {kpis.totalVideos}
              </div>
            </div>
            <div className="group">
              <div className="text-sm font-dm-sans uppercase tracking-wider text-zinc-500 mb-2">
                Avg. Engagement Rate
              </div>
              <div className="font-playfair text-4xl font-semibold text-amber-500">
                {kpis.avgEngagementRate}%
              </div>
            </div>
            <div className="group">
              <div className="text-sm font-dm-sans uppercase tracking-wider text-zinc-500 mb-2">
                Total Views
              </div>
              <div className="font-playfair text-4xl font-semibold text-amber-500">
                {kpis.totalViews}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="border-b border-zinc-800 bg-black/10">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Search by caption..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 font-dm-sans text-sm focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              />
            </div>

            {/* Media Type Filter */}
            <div>
              <select
                value={mediaTypeFilter}
                onChange={(e) => setMediaTypeFilter(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 font-dm-sans text-sm focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="VIDEO">Videos</option>
                <option value="REEL">Reels</option>
                <option value="CAROUSEL_ALBUM">Carousels</option>
              </select>
            </div>

            {/* Notes Filter */}
            <div>
              <select
                value={notesFilter}
                onChange={(e) => setNotesFilter(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 font-dm-sans text-sm focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all cursor-pointer"
              >
                <option value="all">All Notes</option>
                <option value="with_notes">Has Notes</option>
                <option value="without_notes">No Notes</option>
              </select>
            </div>
          </div>

          {/* Sort Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm font-dm-sans text-zinc-500 uppercase tracking-wider">
              Sort by:
            </span>
            {[
              { field: 'posted_at' as SortField, label: 'Date' },
              { field: 'plays' as SortField, label: 'Views' },
              { field: 'engagement_rate' as SortField, label: 'Engagement' },
              { field: 'likes' as SortField, label: 'Likes' },
              { field: 'saves' as SortField, label: 'Saves' },
            ].map(({ field, label }) => (
              <button
                key={field}
                onClick={() => handleSort(field)}
                className={`px-4 py-2 rounded-full font-dm-sans text-sm font-medium transition-all ${
                  sortField === field
                    ? 'bg-amber-500 text-black'
                    : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                }`}
              >
                {label}
                {sortField === field && (
                  <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video List */}
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="space-y-6">
          {filteredAndSortedVideos.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-dm-sans text-zinc-500 text-lg">
                {videos.length === 0
                  ? 'No videos found. Sync your Instagram data using POST /api/sync'
                  : 'No videos found matching your filters.'}
              </p>
            </div>
          ) : (
            filteredAndSortedVideos.map((video, index) => (
              <Link
                key={video.ig_media_id}
                href={`/video/${video.ig_media_id}`}
                className="block animate-fade-in-up hover-glow"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="group relative bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-6 transition-all duration-300">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      <div className="relative w-full md:w-32 h-32 rounded-xl overflow-hidden bg-zinc-800">
                        <Image
                          src={video.thumbnail_url || '/placeholder.jpg'}
                          alt={video.caption?.substring(0, 50) || 'Video thumbnail'}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Media Type Badge */}
                        <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-sm rounded text-xs font-dm-sans font-medium text-amber-500">
                          {video.media_type}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <p className="font-dm-sans text-zinc-200 text-base leading-relaxed line-clamp-2 mb-2">
                            {video.caption || 'No caption'}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-zinc-500 font-dm-sans">
                            <span>{formatDate(video.posted_at)}</span>
                            {video.has_notes && (
                              <span className="inline-flex items-center gap-1 text-amber-500">
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                  />
                                </svg>
                                Notes
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Metrics Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mt-4">
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Views
                          </div>
                          <div className="font-playfair text-lg font-semibold text-zinc-100">
                            {formatNumber(video.plays)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Likes
                          </div>
                          <div className="font-playfair text-lg font-semibold text-zinc-100">
                            {formatNumber(video.likes)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Comments
                          </div>
                          <div className="font-playfair text-lg font-semibold text-zinc-100">
                            {formatNumber(video.comments)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Saves
                          </div>
                          <div className="font-playfair text-lg font-semibold text-zinc-100">
                            {formatNumber(video.saves)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Shares
                          </div>
                          <div className="font-playfair text-lg font-semibold text-zinc-100">
                            {formatNumber(video.shares)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Like Rate
                          </div>
                          <div className="font-playfair text-lg font-semibold text-amber-500">
                            {video.like_rate?.toFixed(1)}%
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-dm-sans uppercase tracking-wider text-zinc-600 mb-1">
                            Engagement
                          </div>
                          <div className="font-playfair text-lg font-semibold text-amber-500">
                            {video.engagement_rate?.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow indicator */}
                    <div className="hidden md:flex items-center">
                      <svg
                        className="w-6 h-6 text-zinc-700 group-hover:text-amber-500 group-hover:translate-x-1 transition-all duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
