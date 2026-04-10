import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

/**
 * GET /api/media
 *
 * List all media with latest metrics
 *
 * Query parameters:
 * - sort: 'posted_at' | 'plays' | 'engagement_rate' (default: 'posted_at')
 * - order: 'asc' | 'desc' (default: 'desc')
 * - has_notes: 'true' | 'false' (optional filter)
 * - media_type: 'REEL' | 'VIDEO' | 'CAROUSEL_ALBUM' (optional filter)
 * - search: search term for caption (optional)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const sort = searchParams.get('sort') || 'posted_at'
    const order = searchParams.get('order') || 'desc'
    const hasNotes = searchParams.get('has_notes')
    const mediaType = searchParams.get('media_type')
    const search = searchParams.get('search')

    // Validate sort parameter
    const validSortFields = ['posted_at', 'plays', 'engagement_rate', 'likes', 'saves', 'shares', 'comments']
    if (!validSortFields.includes(sort)) {
      return NextResponse.json(
        { error: `Invalid sort field. Must be one of: ${validSortFields.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate order parameter
    if (order !== 'asc' && order !== 'desc') {
      return NextResponse.json(
        { error: 'Invalid order. Must be "asc" or "desc"' },
        { status: 400 }
      )
    }

    const supabase = createServerClient() as any

    // Build query
    let query = supabase
      .from('v_media_latest_metrics')
      .select('*')

    // Apply filters
    if (hasNotes !== null) {
      query = query.eq('has_notes', hasNotes === 'true')
    }

    if (mediaType) {
      query = query.eq('media_type', mediaType)
    }

    if (search) {
      query = query.ilike('caption', `%${search}%`)
    }

    // Apply sorting
    query = query.order(sort, { ascending: order === 'asc' })

    const { data, error, count } = await query

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      data,
      count: count || data?.length || 0
    })

  } catch (error) {
    console.error('Unexpected error in GET /api/media:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
