import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

/**
 * PUT /api/media/[ig_media_id]/notes
 *
 * Update or create video notes for a specific media item
 *
 * Body: Partial VideoNotes fields (all optional except ig_media_id which comes from URL)
 * {
 *   hook_type?: string
 *   hook_clarity?: number
 *   time_to_context_s?: number
 *   pacing_rating?: number
 *   scene_changes_first3s?: number
 *   subtitles?: boolean
 *   cta_type?: string
 *   share_angle?: string
 *   topic_tag?: string
 *   novelty_score?: number
 *   freeform_notes?: string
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

    // Validate numeric fields
    const numericFields = ['hook_clarity', 'pacing_rating', 'novelty_score', 'time_to_context_s', 'scene_changes_first3s']
    for (const field of numericFields) {
      if (body[field] !== undefined && body[field] !== null) {
        const value = Number(body[field])
        if (isNaN(value)) {
          return NextResponse.json(
            { error: `${field} must be a number` },
            { status: 400 }
          )
        }
        // Validate rating fields are between 1-5
        if (['hook_clarity', 'pacing_rating', 'novelty_score'].includes(field)) {
          if (value < 1 || value > 5) {
            return NextResponse.json(
              { error: `${field} must be between 1 and 5` },
              { status: 400 }
            )
          }
        }
      }
    }

    // Validate boolean fields
    if (body.subtitles !== undefined && typeof body.subtitles !== 'boolean') {
      return NextResponse.json(
        { error: 'subtitles must be a boolean' },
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

    // Upsert the video notes
    const { data, error } = await supabase
      .from('video_notes')
      .upsert({
        ig_media_id,
        ...body,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'ig_media_id'
      })
      .select()
      .single()

    if (error) {
      console.error('Error upserting video notes:', error)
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
    console.error('Unexpected error in PUT /api/media/[ig_media_id]/notes:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
