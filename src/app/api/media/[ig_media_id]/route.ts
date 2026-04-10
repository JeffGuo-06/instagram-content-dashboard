import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

/**
 * GET /api/media/[ig_media_id]
 *
 * Get single media with all details including:
 * - Media info
 * - Latest metrics
 * - All metric snapshots (for trend analysis)
 * - Video notes
 * - Metric notes
 * - Tags
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ig_media_id: string }> }
) {
  try {
    const { ig_media_id } = await params

    if (!ig_media_id) {
      return NextResponse.json(
        { error: 'ig_media_id is required' },
        { status: 400 }
      )
    }

    const supabase = createServerClient() as any

    // Fetch media info
    const { data: media, error: mediaError } = await supabase
      .from('ig_media')
      .select('*')
      .eq('ig_media_id', ig_media_id)
      .single()

    if (mediaError) {
      if (mediaError.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Media not found' },
          { status: 404 }
        )
      }
      console.error('Error fetching media:', mediaError)
      return NextResponse.json(
        { error: mediaError.message },
        { status: 500 }
      )
    }

    // Fetch latest metrics from view
    const { data: latestMetrics } = await supabase
      .from('v_media_latest_metrics')
      .select('*')
      .eq('ig_media_id', ig_media_id)
      .single()

    // Fetch all metric snapshots for trends
    const { data: metricSnapshots, error: snapshotsError } = await supabase
      .from('ig_metric_snapshots')
      .select('*')
      .eq('ig_media_id', ig_media_id)
      .order('pulled_at', { ascending: true })

    if (snapshotsError) {
      console.error('Error fetching metric snapshots:', snapshotsError)
    }

    // Fetch video notes
    const { data: videoNotes } = await supabase
      .from('video_notes')
      .select('*')
      .eq('ig_media_id', ig_media_id)
      .single()

    // Fetch metric notes
    const { data: metricNotes } = await supabase
      .from('metric_notes')
      .select('*')
      .eq('ig_media_id', ig_media_id)

    // Fetch tags
    const { data: mediaTags } = await supabase
      .from('media_tags')
      .select(`
        tag_id,
        tags (
          id,
          name,
          type
        )
      `)
      .eq('ig_media_id', ig_media_id)

    const tags = mediaTags?.map((mt: any) => mt.tags).filter(Boolean) || []

    return NextResponse.json({
      media,
      mediaWithMetrics: latestMetrics,
      metricSnapshots: metricSnapshots || [],
      videoNotes: videoNotes || null,
      metricNotes: metricNotes || [],
      tags
    })

  } catch (error) {
    console.error('Unexpected error in GET /api/media/[ig_media_id]:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
