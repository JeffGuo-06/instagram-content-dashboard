import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

/**
 * PUT /api/media/[ig_media_id]/metric-notes
 *
 * Update or create a metric-specific note for a media item
 *
 * Body:
 * {
 *   metric_name: string (required) - e.g., 'engagement_rate', 'plays', 'save_rate'
 *   note: string (required) - the note content
 * }
 */
export async function PUT(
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

    const body = await request.json()
    const { metric_name, note } = body

    // Validate required fields
    if (!metric_name || typeof metric_name !== 'string') {
      return NextResponse.json(
        { error: 'metric_name is required and must be a string' },
        { status: 400 }
      )
    }

    if (!note || typeof note !== 'string') {
      return NextResponse.json(
        { error: 'note is required and must be a string' },
        { status: 400 }
      )
    }

    // Validate metric_name is a valid metric
    const validMetrics = [
      'plays', 'reach', 'impressions', 'likes', 'comments', 'saves', 'shares',
      'like_rate', 'comment_rate', 'save_rate', 'share_rate', 'engagement_rate'
    ]

    if (!validMetrics.includes(metric_name)) {
      return NextResponse.json(
        { error: `Invalid metric_name. Must be one of: ${validMetrics.join(', ')}` },
        { status: 400 }
      )
    }

    const supabase = createServerClient() as any

    // First verify the media exists
    const { data: mediaExists, error: mediaError } = await supabase
      .from('ig_media')
      .select('ig_media_id')
      .eq('ig_media_id', ig_media_id)
      .single()

    if (mediaError) {
      if (mediaError.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Media not found' },
          { status: 404 }
        )
      }
      console.error('Error checking media existence:', mediaError)
      return NextResponse.json(
        { error: mediaError.message },
        { status: 500 }
      )
    }

    // Check if a metric note already exists for this combination
    const { data: existingNote } = await supabase
      .from('metric_notes')
      .select('id')
      .eq('ig_media_id', ig_media_id)
      .eq('metric_name', metric_name)
      .single()

    let data, error

    if (existingNote) {
      // Update existing note
      const result = await supabase
        .from('metric_notes')
        .update({
          note,
          updated_at: new Date().toISOString()
        })
        .eq('id', existingNote.id)
        .select()
        .single()

      data = result.data
      error = result.error
    } else {
      // Insert new note
      const result = await supabase
        .from('metric_notes')
        .insert({
          ig_media_id,
          metric_name,
          note,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      data = result.data
      error = result.error
    }

    if (error) {
      console.error('Error upserting metric note:', error)
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data
    })

  } catch (error) {
    console.error('Unexpected error in PUT /api/media/[ig_media_id]/metric-notes:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
