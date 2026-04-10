import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import {
  isInstagramConfigured,
  getUser,
  getAllMedia,
  getMediaInsights,
  calculateRates
} from '@/lib/instagram'

/**
 * POST /api/sync
 *
 * Sync media and metrics from Instagram to Supabase
 * - Fetches user profile and all media
 * - Fetches insights for each media item
 * - Stores everything in Supabase
 */
export async function POST(request: NextRequest) {
  try {
    // Check Instagram is configured
    if (!isInstagramConfigured()) {
      return NextResponse.json(
        { error: 'Instagram API is not configured. Set INSTAGRAM_ACCESS_TOKEN in your environment.' },
        { status: 400 }
      )
    }

    const supabase = createServerClient() as any

    // Step 1: Get user profile from Instagram
    console.log('Fetching Instagram user profile...')
    const user = await getUser()

    // Upsert account
    const { error: accountError } = await supabase
      .from('ig_accounts')
      .upsert({
        ig_user_id: user.id,
        username: user.username,
        profile_pic_url: user.profile_picture_url || null
      }, { onConflict: 'ig_user_id' })

    if (accountError) {
      console.error('Error upserting account:', accountError)
      return NextResponse.json(
        { error: `Failed to save account: ${accountError.message}` },
        { status: 500 }
      )
    }

    // Step 2: Fetch all media from Instagram
    console.log('Fetching Instagram media...')
    const media = await getAllMedia(100) // Get up to 100 items

    console.log(`Found ${media.length} media items`)

    // Step 3: Upsert media and fetch insights for each
    const results = {
      media_synced: 0,
      metrics_synced: 0,
      errors: [] as string[]
    }

    for (const item of media) {
      try {
        // Upsert media item
        const { error: mediaError } = await supabase
          .from('ig_media')
          .upsert({
            ig_media_id: item.id,
            ig_user_id: user.id,
            media_type: item.media_type,
            permalink: item.permalink,
            caption: item.caption || null,
            posted_at: item.timestamp,
            thumbnail_url: item.thumbnail_url || item.media_url || null
          }, { onConflict: 'ig_media_id' })

        if (mediaError) {
          results.errors.push(`Media ${item.id}: ${mediaError.message}`)
          continue
        }

        results.media_synced++

        // Try to fetch insights, fall back to basic counts from media object
        let insights = await getMediaInsights(item.id, item.media_type)

        // Use like_count and comments_count from media if insights not available
        const likes = insights.likes || (item as any).like_count || null
        const comments = insights.comments || (item as any).comments_count || null
        const reach = insights.reach || null

        // Override insights with media counts if needed
        if (!insights.likes && (item as any).like_count) {
          insights.likes = (item as any).like_count
        }
        if (!insights.comments && (item as any).comments_count) {
          insights.comments = (item as any).comments_count
        }

        const rates = calculateRates(insights, reach)

        const { error: snapshotError } = await supabase
          .from('ig_metric_snapshots')
          .insert({
            ig_media_id: item.id,
            pulled_at: new Date().toISOString(),
            plays: insights.plays || null,
            reach: reach,
            impressions: insights.impressions || null,
            likes: likes,
            comments: comments,
            saves: insights.saved || null,
            shares: insights.shares || null,
            like_rate: rates.like_rate,
            comment_rate: rates.comment_rate,
            save_rate: rates.save_rate,
            share_rate: rates.share_rate,
            engagement_rate: rates.engagement_rate
          })

        if (snapshotError) {
          results.errors.push(`Metrics ${item.id}: ${snapshotError.message}`)
        } else {
          results.metrics_synced++
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100))

      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error'
        results.errors.push(`Item ${item.id}: ${message}`)
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Sync completed',
      account: {
        ig_user_id: user.id,
        username: user.username
      },
      results
    })

  } catch (error) {
    console.error('Unexpected error in POST /api/sync:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Sync failed: ${message}` },
      { status: 500 }
    )
  }
}

/**
 * GET /api/sync
 *
 * Get sync status / check if Instagram is configured
 */
export async function GET() {
  const configured = isInstagramConfigured()

  if (!configured) {
    return NextResponse.json({
      configured: false,
      message: 'Instagram API not configured. Add INSTAGRAM_ACCESS_TOKEN to your environment.'
    })
  }

  try {
    const user = await getUser()
    return NextResponse.json({
      configured: true,
      account: {
        id: user.id,
        username: user.username,
        media_count: user.media_count
      }
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({
      configured: true,
      error: `Could not verify token: ${message}`
    })
  }
}
