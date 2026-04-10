'use client'

import { useState, useEffect } from 'react'
import type { VideoNotes, MetricNote, MediaWithMetrics } from '@/types/database'

// Mock data for MVP
const MOCK_VIDEO_DATA: MediaWithMetrics = {
  ig_media_id: '18012345678901234',
  ig_user_id: 'user123',
  media_type: 'VIDEO',
  permalink: 'https://www.instagram.com/p/ABC123/',
  caption: 'This is an example video caption that demonstrates how the expand/collapse functionality works when the caption is really long. In this video, we explore the latest trends in content creation and how to optimize for engagement. The key is to start with a strong hook that captures attention in the first 3 seconds, maintain good pacing throughout, and end with a clear call to action.',
  posted_at: '2026-01-15T10:30:00Z',
  thumbnail_url: null,
  plays: 15420,
  reach: 12350,
  impressions: 18900,
  likes: 890,
  comments: 45,
  saves: 234,
  shares: 123,
  like_rate: 7.2,
  comment_rate: 0.36,
  save_rate: 1.89,
  share_rate: 0.99,
  engagement_rate: 10.44,
  pulled_at: '2026-01-29T08:00:00Z',
  has_notes: false,
}

interface VideoDetailPageProps {
  params: {
    ig_media_id: string
  }
}

type HookType = 'question' | 'bold_claim' | 'pattern_interrupt' | 'story' | 'statistic'
type CTAType = 'none' | 'follow' | 'comment' | 'share' | 'save' | 'link'

interface VideoNotesForm {
  hook_type: HookType | null
  hook_clarity: number
  time_to_context_s: number
  pacing_rating: number
  scene_changes_first3s: number
  subtitles: boolean
  cta_type: CTAType
  share_angle: string
  topic_tag: string
  novelty_score: number
  freeform_notes: string
}

interface MetricNoteForm {
  [key: string]: string
}

export default function VideoDetailPage({ params }: VideoDetailPageProps) {
  const [videoData] = useState<MediaWithMetrics>(MOCK_VIDEO_DATA)
  const [captionExpanded, setCaptionExpanded] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [mounted, setMounted] = useState(false)

  const [videoNotes, setVideoNotes] = useState<VideoNotesForm>({
    hook_type: null,
    hook_clarity: 3,
    time_to_context_s: 0,
    pacing_rating: 3,
    scene_changes_first3s: 0,
    subtitles: false,
    cta_type: 'none',
    share_angle: '',
    topic_tag: '',
    novelty_score: 3,
    freeform_notes: '',
  })

  const [metricNotes, setMetricNotes] = useState<MetricNoteForm>({
    plays: '',
    reach: '',
    impressions: '',
    likes: '',
    comments: '',
    saves: '',
    shares: '',
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const formatNumber = (num: number | null): string => {
    if (num === null) return '—'
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveSuccess(false)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    console.log('Saving video notes:', videoNotes)
    console.log('Saving metric notes:', metricNotes)

    setIsSaving(false)
    setSaveSuccess(true)

    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const caption = videoData.caption || ''
  const shouldTruncate = caption.length > 200

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100">
      <div className="max-w-[1800px] mx-auto px-6 py-12">
        {/* Header */}
        <div className={`mb-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <a
            href="/"
            className="inline-flex items-center text-[#d4a574] hover:text-[#e4b584] transition-colors mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </a>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">
            Video Analysis
          </h1>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN - Video Info */}
          <div className="space-y-6">
            {/* Video Thumbnail */}
            <div className={`transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="relative aspect-[9/16] max-w-md mx-auto bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg overflow-hidden border border-gray-800">
                {videoData.thumbnail_url ? (
                  <img
                    src={videoData.thumbnail_url}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <svg className="w-20 h-20 mx-auto text-gray-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-gray-600 font-dm-sans">Video Preview</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Caption */}
            <div className={`bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-lg p-6 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <h3 className="font-playfair text-xl font-semibold mb-3 text-[#d4a574]">Caption</h3>
              <p className="font-dm-sans text-gray-300 leading-relaxed whitespace-pre-wrap">
                {shouldTruncate && !captionExpanded
                  ? caption.slice(0, 200) + '...'
                  : caption}
              </p>
              {shouldTruncate && (
                <button
                  onClick={() => setCaptionExpanded(!captionExpanded)}
                  className="mt-3 text-[#d4a574] hover:text-[#e4b584] font-dm-sans text-sm transition-colors"
                >
                  {captionExpanded ? 'Show less' : 'Show more'}
                </button>
              )}
            </div>

            {/* Post Info */}
            <div className={`flex items-center gap-4 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <span className="inline-flex items-center px-4 py-2 bg-[#d4a574]/10 border border-[#d4a574]/30 rounded-full text-[#d4a574] font-dm-sans text-sm">
                {videoData.media_type}
              </span>
              <span className="text-gray-400 font-dm-sans text-sm">
                Posted {formatDate(videoData.posted_at)}
              </span>
            </div>

            {/* Metrics */}
            <div className={`space-y-4 transition-all duration-700 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <h3 className="font-playfair text-2xl font-semibold text-[#d4a574]">Performance Metrics</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricCard
                  label="Plays"
                  value={formatNumber(videoData.plays)}
                  metricKey="plays"
                  note={metricNotes.plays}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, plays: value })}
                />
                <MetricCard
                  label="Reach"
                  value={formatNumber(videoData.reach)}
                  metricKey="reach"
                  note={metricNotes.reach}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, reach: value })}
                />
                <MetricCard
                  label="Impressions"
                  value={formatNumber(videoData.impressions)}
                  metricKey="impressions"
                  note={metricNotes.impressions}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, impressions: value })}
                />
                <MetricCard
                  label="Likes"
                  value={formatNumber(videoData.likes)}
                  rate={videoData.like_rate}
                  metricKey="likes"
                  note={metricNotes.likes}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, likes: value })}
                />
                <MetricCard
                  label="Comments"
                  value={formatNumber(videoData.comments)}
                  rate={videoData.comment_rate}
                  metricKey="comments"
                  note={metricNotes.comments}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, comments: value })}
                />
                <MetricCard
                  label="Saves"
                  value={formatNumber(videoData.saves)}
                  rate={videoData.save_rate}
                  metricKey="saves"
                  note={metricNotes.saves}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, saves: value })}
                />
                <MetricCard
                  label="Shares"
                  value={formatNumber(videoData.shares)}
                  rate={videoData.share_rate}
                  metricKey="shares"
                  note={metricNotes.shares}
                  onNoteChange={(value) => setMetricNotes({ ...metricNotes, shares: value })}
                />
                <MetricCard
                  label="Engagement Rate"
                  value={videoData.engagement_rate ? `${videoData.engagement_rate.toFixed(2)}%` : '—'}
                  isHighlight
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Notes Editor */}
          <div className={`transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="sticky top-6 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-lg overflow-hidden">
              <div className="p-6 space-y-8 max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
                {/* Hook Analysis */}
                <section>
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-[#d4a574]">Hook Analysis</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">Hook Type</label>
                      <select
                        value={videoNotes.hook_type || ''}
                        onChange={(e) => setVideoNotes({ ...videoNotes, hook_type: e.target.value as HookType || null })}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors"
                      >
                        <option value="">Select hook type...</option>
                        <option value="question">Question</option>
                        <option value="bold_claim">Bold Claim</option>
                        <option value="pattern_interrupt">Pattern Interrupt</option>
                        <option value="story">Story</option>
                        <option value="statistic">Statistic</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">
                        Hook Clarity: {videoNotes.hook_clarity}
                      </label>
                      <Slider
                        value={videoNotes.hook_clarity}
                        onChange={(value) => setVideoNotes({ ...videoNotes, hook_clarity: value })}
                        min={1}
                        max={5}
                      />
                    </div>

                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">Time to Context (seconds)</label>
                      <input
                        type="number"
                        value={videoNotes.time_to_context_s}
                        onChange={(e) => setVideoNotes({ ...videoNotes, time_to_context_s: parseInt(e.target.value) || 0 })}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </section>

                {/* Pacing & Structure */}
                <section>
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-[#d4a574]">Pacing & Structure</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">
                        Pacing Rating: {videoNotes.pacing_rating}
                      </label>
                      <Slider
                        value={videoNotes.pacing_rating}
                        onChange={(value) => setVideoNotes({ ...videoNotes, pacing_rating: value })}
                        min={1}
                        max={5}
                      />
                    </div>

                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">Scene Changes in First 3s</label>
                      <input
                        type="number"
                        value={videoNotes.scene_changes_first3s}
                        onChange={(e) => setVideoNotes({ ...videoNotes, scene_changes_first3s: parseInt(e.target.value) || 0 })}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors"
                        placeholder="0"
                      />
                    </div>

                    <div>
                      <label className="flex items-center justify-between font-dm-sans text-sm text-gray-400 mb-2">
                        Has Subtitles
                        <Toggle
                          checked={videoNotes.subtitles}
                          onChange={(checked) => setVideoNotes({ ...videoNotes, subtitles: checked })}
                        />
                      </label>
                    </div>
                  </div>
                </section>

                {/* CTA */}
                <section>
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-[#d4a574]">Call to Action</h3>

                  <div>
                    <label className="block font-dm-sans text-sm text-gray-400 mb-2">CTA Type</label>
                    <select
                      value={videoNotes.cta_type}
                      onChange={(e) => setVideoNotes({ ...videoNotes, cta_type: e.target.value as CTAType })}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors"
                    >
                      <option value="none">None</option>
                      <option value="follow">Follow</option>
                      <option value="comment">Comment</option>
                      <option value="share">Share</option>
                      <option value="save">Save</option>
                      <option value="link">Link</option>
                    </select>
                  </div>
                </section>

                {/* Content Analysis */}
                <section>
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-[#d4a574]">Content Analysis</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">Share Angle</label>
                      <input
                        type="text"
                        value={videoNotes.share_angle}
                        onChange={(e) => setVideoNotes({ ...videoNotes, share_angle: e.target.value })}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors"
                        placeholder="Why would someone share this?"
                      />
                    </div>

                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">Topic Tag</label>
                      <input
                        type="text"
                        value={videoNotes.topic_tag}
                        onChange={(e) => setVideoNotes({ ...videoNotes, topic_tag: e.target.value })}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors"
                        placeholder="e.g., tutorial, behind-the-scenes"
                      />
                    </div>

                    <div>
                      <label className="block font-dm-sans text-sm text-gray-400 mb-2">
                        Novelty Score: {videoNotes.novelty_score}
                      </label>
                      <Slider
                        value={videoNotes.novelty_score}
                        onChange={(value) => setVideoNotes({ ...videoNotes, novelty_score: value })}
                        min={1}
                        max={5}
                      />
                    </div>
                  </div>
                </section>

                {/* General Notes */}
                <section>
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-[#d4a574]">General Notes</h3>

                  <textarea
                    value={videoNotes.freeform_notes}
                    onChange={(e) => setVideoNotes({ ...videoNotes, freeform_notes: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 font-dm-sans text-gray-100 focus:outline-none focus:border-[#d4a574] transition-colors resize-none"
                    rows={6}
                    placeholder="Overall observations, insights, and analysis..."
                  />
                </section>
              </div>

              {/* Save Button */}
              <div className="sticky bottom-0 p-6 bg-gradient-to-t from-gray-900 via-gray-900 to-transparent border-t border-gray-800">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className={`w-full py-4 rounded-lg font-dm-sans font-semibold text-lg transition-all duration-300 ${
                    saveSuccess
                      ? 'bg-green-600 text-white'
                      : 'bg-[#d4a574] hover:bg-[#e4b584] text-gray-900 hover:shadow-lg hover:shadow-[#d4a574]/20'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSaving ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-900" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </span>
                  ) : saveSuccess ? (
                    <span className="flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Saved!
                    </span>
                  ) : (
                    'Save Analysis'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d4a574;
          border-radius: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #e4b584;
        }
      `}</style>
    </div>
  )
}

// MetricCard Component
interface MetricCardProps {
  label: string
  value: string
  rate?: number | null
  isHighlight?: boolean
  metricKey?: string
  note?: string
  onNoteChange?: (value: string) => void
}

function MetricCard({ label, value, rate, isHighlight, metricKey, note, onNoteChange }: MetricCardProps) {
  return (
    <div className={`p-4 rounded-lg border transition-all duration-300 hover:scale-[1.02] ${
      isHighlight
        ? 'bg-[#d4a574]/10 border-[#d4a574]/30'
        : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
    }`}>
      <div className="flex justify-between items-start mb-1">
        <span className="font-dm-sans text-sm text-gray-400">{label}</span>
        {rate !== undefined && rate !== null && (
          <span className="text-xs text-[#d4a574] font-dm-sans">{rate.toFixed(2)}%</span>
        )}
      </div>
      <div className={`font-playfair text-2xl font-semibold ${isHighlight ? 'text-[#d4a574]' : 'text-white'}`}>
        {value}
      </div>

      {metricKey && onNoteChange !== undefined && (
        <div className="mt-3">
          <input
            type="text"
            value={note || ''}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="Add note..."
            className="w-full bg-gray-900/50 border border-gray-700 rounded px-2 py-1.5 text-xs font-dm-sans text-gray-300 placeholder-gray-600 focus:outline-none focus:border-[#d4a574] transition-colors"
          />
        </div>
      )}
    </div>
  )
}

// Slider Component
interface SliderProps {
  value: number
  onChange: (value: number) => void
  min: number
  max: number
}

function Slider({ value, onChange, min, max }: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className="relative pt-2">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="slider w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #d4a574 0%, #d4a574 ${percentage}%, #374151 ${percentage}%, #374151 100%)`
        }}
      />
      <div className="flex justify-between mt-2">
        {Array.from({ length: max - min + 1 }, (_, i) => i + min).map((num) => (
          <span
            key={num}
            className={`text-xs font-dm-sans ${value === num ? 'text-[#d4a574] font-semibold' : 'text-gray-600'}`}
          >
            {num}
          </span>
        ))}
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #d4a574;
          cursor: pointer;
          box-shadow: 0 0 0 4px rgba(212, 165, 116, 0.2);
          transition: all 0.2s ease;
        }

        .slider::-webkit-slider-thumb:hover {
          background: #e4b584;
          box-shadow: 0 0 0 6px rgba(212, 165, 116, 0.3);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #d4a574;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 0 4px rgba(212, 165, 116, 0.2);
          transition: all 0.2s ease;
        }

        .slider::-moz-range-thumb:hover {
          background: #e4b584;
          box-shadow: 0 0 0 6px rgba(212, 165, 116, 0.3);
        }
      `}</style>
    </div>
  )
}

// Toggle Component
interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

function Toggle({ checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#d4a574] focus:ring-offset-2 focus:ring-offset-gray-900 ${
        checked ? 'bg-[#d4a574]' : 'bg-gray-700'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}
