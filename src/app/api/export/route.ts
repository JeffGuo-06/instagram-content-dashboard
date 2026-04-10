import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import type { MediaWithMetrics, VideoNotes, MetricNote } from '@/types/database'

/**
 * GET /api/export
 *
 * Export all media data with metrics and notes
 *
 * Query parameters:
 * - format: 'json' | 'csv' (default: 'json')
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const format = searchParams.get('format') || 'json'

    if (format !== 'json' && format !== 'csv') {
      return NextResponse.json(
        { error: 'Invalid format. Must be "json" or "csv"' },
        { status: 400 }
      )
    }

    const supabase = createServerClient() as any

    // Fetch all media with latest metrics
    const { data: mediaList, error: mediaError } = await supabase
      .from('v_media_latest_metrics')
      .select('*')
      .order('posted_at', { ascending: false })

    if (mediaError) {
      console.error('Error fetching media:', mediaError)
      return NextResponse.json(
        { error: mediaError.message },
        { status: 500 }
      )
    }

    // Fetch all video notes
    const { data: allVideoNotes } = await supabase
      .from('video_notes')
      .select('*')

    // Fetch all metric notes
    const { data: allMetricNotes } = await supabase
      .from('metric_notes')
      .select('*')

    // Combine data with explicit typing
    const typedMediaList = mediaList as MediaWithMetrics[] | null
    const typedVideoNotes = allVideoNotes as VideoNotes[] | null
    const typedMetricNotes = allMetricNotes as MetricNote[] | null

    const exportData = (typedMediaList || []).map(media => {
      const videoNote = typedVideoNotes?.find(n => n.ig_media_id === media.ig_media_id)
      const metricNotesForMedia = typedMetricNotes?.filter(n => n.ig_media_id === media.ig_media_id) || []

      return {
        ...media,
        video_notes: videoNote || null,
        metric_notes: metricNotesForMedia
      }
    })

    // Return JSON format
    if (format === 'json') {
      return NextResponse.json({
        data: exportData,
        count: exportData.length,
        exported_at: new Date().toISOString()
      })
    }

    // Return CSV format
    if (format === 'csv') {
      const csv = convertToCSV(exportData)

      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="instagram-analytics-${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    }

  } catch (error) {
    console.error('Unexpected error in GET /api/export:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Convert data to CSV format
 */
function convertToCSV(data: any[]): string {
  if (data.length === 0) {
    return 'No data to export'
  }

  // Define CSV headers - flattened structure
  const headers = [
    'ig_media_id',
    'media_type',
    'posted_at',
    'caption',
    'permalink',
    'plays',
    'reach',
    'impressions',
    'likes',
    'comments',
    'saves',
    'shares',
    'like_rate',
    'comment_rate',
    'save_rate',
    'share_rate',
    'engagement_rate',
    'has_notes',
    'hook_type',
    'hook_clarity',
    'time_to_context_s',
    'pacing_rating',
    'scene_changes_first3s',
    'subtitles',
    'cta_type',
    'share_angle',
    'topic_tag',
    'novelty_score',
    'freeform_notes',
    'metric_notes_count',
    'metric_notes_summary'
  ]

  // Create CSV rows
  const rows = data.map(item => {
    const videoNotes = item.video_notes || {}
    const metricNotes = item.metric_notes || []

    // Create a summary of metric notes
    const metricNotesSummary = metricNotes
      .map((mn: any) => `${mn.metric_name}: ${mn.note}`)
      .join(' | ')

    return [
      escapeCSV(item.ig_media_id),
      escapeCSV(item.media_type),
      escapeCSV(item.posted_at),
      escapeCSV(item.caption || ''),
      escapeCSV(item.permalink),
      item.plays || 0,
      item.reach || 0,
      item.impressions || 0,
      item.likes || 0,
      item.comments || 0,
      item.saves || 0,
      item.shares || 0,
      item.like_rate || 0,
      item.comment_rate || 0,
      item.save_rate || 0,
      item.share_rate || 0,
      item.engagement_rate || 0,
      item.has_notes || false,
      escapeCSV(videoNotes.hook_type || ''),
      videoNotes.hook_clarity || '',
      videoNotes.time_to_context_s || '',
      videoNotes.pacing_rating || '',
      videoNotes.scene_changes_first3s || '',
      videoNotes.subtitles || '',
      escapeCSV(videoNotes.cta_type || ''),
      escapeCSV(videoNotes.share_angle || ''),
      escapeCSV(videoNotes.topic_tag || ''),
      videoNotes.novelty_score || '',
      escapeCSV(videoNotes.freeform_notes || ''),
      metricNotes.length,
      escapeCSV(metricNotesSummary)
    ].join(',')
  })

  // Combine headers and rows
  return [headers.join(','), ...rows].join('\n')
}

/**
 * Escape CSV values
 */
function escapeCSV(value: any): string {
  if (value === null || value === undefined) {
    return ''
  }

  const stringValue = String(value)

  // If the value contains comma, quote, or newline, wrap in quotes and escape quotes
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`
  }

  return stringValue
}
