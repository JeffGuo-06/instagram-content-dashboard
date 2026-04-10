/**
 * Instagram Graph API Client
 *
 * Handles communication with Instagram's Graph API using Instagram Login.
 * Requires an access token from Instagram OAuth.
 */

const INSTAGRAM_API_BASE = 'https://graph.instagram.com'

export interface InstagramUser {
  id: string
  username: string
  account_type?: string
  media_count?: number
}

export interface InstagramMedia {
  id: string
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM' | 'REEL'
  media_url?: string
  thumbnail_url?: string
  permalink: string
  caption?: string
  timestamp: string
  username?: string
  like_count?: number
  comments_count?: number
}

export interface InstagramInsights {
  plays?: number
  reach?: number
  impressions?: number
  likes?: number
  comments?: number
  saved?: number
  shares?: number
  total_interactions?: number
}

interface InstagramApiError {
  error: {
    message: string
    type: string
    code: number
  }
}

function getAccessToken(): string {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN
  if (!token) {
    throw new Error('INSTAGRAM_ACCESS_TOKEN is not configured')
  }
  return token
}

async function fetchFromInstagram<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const token = getAccessToken()
  const url = new URL(`${INSTAGRAM_API_BASE}${endpoint}`)
  url.searchParams.set('access_token', token)

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  const response = await fetch(url.toString())
  const data = await response.json()

  if (!response.ok) {
    const error = data as InstagramApiError
    throw new Error(`Instagram API Error: ${error.error?.message || 'Unknown error'}`)
  }

  return data as T
}

/**
 * Get the Instagram user profile information
 */
export async function getUser(): Promise<InstagramUser> {
  return fetchFromInstagram<InstagramUser>('/me', {
    fields: 'id,username,account_type,media_count'
  })
}

/**
 * Get all media for the Instagram account
 * Handles pagination automatically
 */
export async function getAllMedia(limit: number = 100): Promise<InstagramMedia[]> {
  const allMedia: InstagramMedia[] = []
  let nextUrl: string | null = null

  // First request - include like_count and comments_count if available
  const fields = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp,username,like_count,comments_count'
  const firstPage = await fetchFromInstagram<{
    data: InstagramMedia[]
    paging?: { next?: string }
  }>('/me/media', { fields, limit: Math.min(limit, 50).toString() })

  allMedia.push(...(firstPage.data || []))
  nextUrl = firstPage.paging?.next || null

  // Paginate
  while (nextUrl && allMedia.length < limit) {
    const response = await fetch(nextUrl)
    const data = await response.json()

    if (data.data) {
      allMedia.push(...data.data)
    }
    nextUrl = data.paging?.next || null
  }

  return allMedia.slice(0, limit)
}

/**
 * Get insights for a specific media item
 * Note: Insights require instagram_manage_insights permission
 */
export async function getMediaInsights(mediaId: string, mediaType: string): Promise<InstagramInsights> {
  // Different metrics available based on media type
  let metrics: string[]

  if (mediaType === 'REEL') {
    metrics = ['plays', 'reach', 'likes', 'comments', 'saved', 'shares', 'total_interactions']
  } else if (mediaType === 'VIDEO') {
    metrics = ['plays', 'reach', 'impressions', 'likes', 'comments', 'saved', 'shares']
  } else {
    // Images and carousels
    metrics = ['reach', 'impressions', 'likes', 'comments', 'saved', 'shares']
  }

  try {
    const response = await fetchFromInstagram<{
      data: Array<{ name: string; values: Array<{ value: number }> }>
    }>(`/${mediaId}/insights`, {
      metric: metrics.join(',')
    })

    const insights: InstagramInsights = {}

    for (const metric of response.data || []) {
      const value = metric.values[0]?.value || 0
      switch (metric.name) {
        case 'plays':
          insights.plays = value
          break
        case 'reach':
          insights.reach = value
          break
        case 'impressions':
          insights.impressions = value
          break
        case 'likes':
          insights.likes = value
          break
        case 'comments':
          insights.comments = value
          break
        case 'saved':
          insights.saved = value
          break
        case 'shares':
          insights.shares = value
          break
        case 'total_interactions':
          insights.total_interactions = value
          break
      }
    }

    return insights
  } catch (error) {
    // Insights may not be available for all media or token types
    console.warn(`Could not fetch insights for media ${mediaId}:`, error)
    return {}
  }
}

/**
 * Get basic engagement metrics from the media object itself
 */
export async function getMediaDetails(mediaId: string): Promise<InstagramMedia> {
  return fetchFromInstagram(`/${mediaId}`, {
    fields: 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp,username'
  })
}

/**
 * Calculate engagement rates from insights
 */
export function calculateRates(insights: InstagramInsights, reach: number | null): {
  like_rate: number | null
  comment_rate: number | null
  save_rate: number | null
  share_rate: number | null
  engagement_rate: number | null
} {
  if (!reach || reach === 0) {
    return {
      like_rate: null,
      comment_rate: null,
      save_rate: null,
      share_rate: null,
      engagement_rate: null
    }
  }

  const likes = insights.likes || 0
  const comments = insights.comments || 0
  const saves = insights.saved || 0
  const shares = insights.shares || 0

  const like_rate = parseFloat(((likes / reach) * 100).toFixed(2))
  const comment_rate = parseFloat(((comments / reach) * 100).toFixed(2))
  const save_rate = parseFloat(((saves / reach) * 100).toFixed(2))
  const share_rate = parseFloat(((shares / reach) * 100).toFixed(2))
  const engagement_rate = parseFloat((((likes + comments + saves + shares) / reach) * 100).toFixed(2))

  return { like_rate, comment_rate, save_rate, share_rate, engagement_rate }
}

/**
 * Check if Instagram API is configured
 */
export function isInstagramConfigured(): boolean {
  return !!process.env.INSTAGRAM_ACCESS_TOKEN
}

/**
 * Get the account ID from the token
 */
export async function getAccountId(): Promise<string> {
  const user = await getUser()
  return user.id
}
