import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import {
  isInstagramConfigured,
  getMediaInsights,
  calculateRates
} from '@/lib/instagram'

/**
 * POST /api/sync/metrics
 *
 * Refresh metrics for all existing media in the database
 * Does not fetch new media - use POST /api/sync for that
 */
export async function POST(request: NextRequest) {
  try {
    if (!isInstagramConfigured()) {
      return NextResponse.json(
        { error: 'Instagram API is not configured. Set INSTAGRAM_ACCESS_TOKEN in your environment.' },
        { status: 400 }
      )
    }

    const supabase = createServerClient() as any

    // Get all media from database
    const { data: mediaItems, error: fetchError } = await supabase
      .from('ig_media')
      .select('ig_media_id, media_type')
      .order('posted_at', { ascending: false }) as { data: { ig_media_id: string; media_type: string }[] | null; error: any }

    if (fetchError) {
      return NextResponse.json(
        { error: `Failed to fetch media: ${fetchError.message}` },
        { status: 500 }
      )
    }

    if (!mediaItems || mediaItems.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No media to refresh. Run POST /api/sync first to fetch media.',
        results: { metrics_synced: 0, errors: [] }
      })
    }

    const results = {
      metrics_synced: 0,
      errors: [] as string[]
    }

    for (const item of mediaItems) {
      try {
        const insights = await getMediaInsights(item.ig_media_id, item.media_type)
        const reach = insights.reach || null
        const rates = calculateRates(insights, reach)

        const { error: snapshotError } = await supabase
          .from('ig_metric_snapshots')
          .insert({
            ig_media_id: item.ig_media_id,
            pulled_at: new Date().toISOString(),
            plays: insights.plays || null,
            reach: reach,
            impressions: insights.impressions || null,
            likes: insights.likes || null,
            comments: insights.comments || null,
            saves: insights.saved || null,
            shares: insights.shares || null,
            like_rate: rates.like_rate,
            comment_rate: rates.comment_rate,
            save_rate: rates.save_rate,
            share_rate: rates.share_rate,
            engagement_rate: rates.engagement_rate
          })

        if (snapshotError) {
          results.errors.push(`${item.ig_media_id}: ${snapshotError.message}`)
        } else {
          results.metrics_synced++
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100))

      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error'
        results.errors.push(`${item.ig_media_id}: ${message}`)
      }
    }

    return NextResponse.json({
      success: true,
      message: `Refreshed metrics for ${results.metrics_synced} of ${mediaItems.length} items`,
      results
    })

  } catch (error) {
    console.error('Unexpected error in POST /api/sync/metrics:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Metrics sync failed: ${message}` },
      { status: 500 }
    )
  }
}
