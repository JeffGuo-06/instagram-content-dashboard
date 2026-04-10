# Instagram Video Analytics Dashboard - API Documentation

This document describes all API routes for the Instagram Video Analytics Dashboard.

## Overview

All API routes are built using Next.js 14 App Router Route Handlers. They support both Supabase (production) and mock data (development/testing) modes.

**Base URL**: `/api`

## Environment Detection

The API automatically detects if Supabase is configured by checking:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

If these are not set, the API falls back to mock data from `/src/lib/mock-data.ts`.

---

## API Routes

### 1. GET /api/media

List all media with latest metrics from the `v_media_latest_metrics` view.

**Query Parameters:**
- `sort` (optional): Field to sort by
  - Options: `posted_at`, `plays`, `engagement_rate`, `likes`, `saves`, `shares`, `comments`
  - Default: `posted_at`
- `order` (optional): Sort order
  - Options: `asc`, `desc`
  - Default: `desc`
- `has_notes` (optional): Filter by note presence
  - Options: `true`, `false`
- `media_type` (optional): Filter by media type
  - Options: `REEL`, `VIDEO`, `CAROUSEL_ALBUM`
- `search` (optional): Search in caption text

**Response:**
```json
{
  "data": [
    {
      "ig_media_id": "18012345678901234",
      "ig_user_id": "17841400123456789",
      "media_type": "VIDEO",
      "permalink": "https://www.instagram.com/reel/...",
      "caption": "Behind the scenes...",
      "posted_at": "2024-01-15T14:30:00Z",
      "thumbnail_url": "https://...",
      "plays": 45678,
      "reach": 38456,
      "impressions": 52341,
      "likes": 3421,
      "comments": 234,
      "saves": 567,
      "shares": 189,
      "like_rate": 7.49,
      "comment_rate": 0.51,
      "save_rate": 1.24,
      "share_rate": 0.41,
      "engagement_rate": 9.65,
      "pulled_at": "2024-01-20T10:00:00Z",
      "has_notes": true
    }
  ],
  "count": 8,
  "source": "supabase" // or "mock"
}
```

**Example Requests:**
```bash
# Get all media sorted by engagement
GET /api/media?sort=engagement_rate&order=desc

# Get only videos with notes
GET /api/media?has_notes=true&media_type=VIDEO

# Search for specific content
GET /api/media?search=tutorial
```

---

### 2. GET /api/media/[ig_media_id]

Get detailed information for a single media item including all metric snapshots, notes, and tags.

**URL Parameters:**
- `ig_media_id`: The Instagram media ID

**Response:**
```json
{
  "media": {
    "id": "uuid-...",
    "ig_media_id": "18012345678901234",
    "ig_user_id": "17841400123456789",
    "media_type": "VIDEO",
    "permalink": "https://www.instagram.com/reel/...",
    "caption": "Behind the scenes...",
    "posted_at": "2024-01-15T14:30:00Z",
    "thumbnail_url": "https://...",
    "created_at": "2024-01-15T14:30:00Z"
  },
  "mediaWithMetrics": {
    // Latest metrics (same structure as v_media_latest_metrics)
  },
  "metricSnapshots": [
    {
      "id": "snapshot-...",
      "ig_media_id": "18012345678901234",
      "pulled_at": "2024-01-20T10:00:00Z",
      "plays": 45678,
      "reach": 38456,
      // ... all metrics
    }
  ],
  "videoNotes": {
    "id": "note-1",
    "ig_media_id": "18012345678901234",
    "hook_type": "behind-the-scenes",
    "hook_clarity": 4,
    "time_to_context_s": 3,
    "pacing_rating": 4,
    "scene_changes_first3s": 2,
    "subtitles": true,
    "cta_type": "implicit",
    "share_angle": "process",
    "topic_tag": "production",
    "novelty_score": 3,
    "freeform_notes": "Good engagement from BTS content...",
    "updated_at": "2024-01-16T10:00:00Z"
  },
  "metricNotes": [
    {
      "id": "metric-note-1",
      "ig_media_id": "18012345678901234",
      "metric_name": "engagement_rate",
      "note": "Highest engagement rate due to...",
      "updated_at": "2024-01-16T15:00:00Z"
    }
  ],
  "tags": [
    {
      "id": "tag-1",
      "name": "tutorial",
      "type": "format"
    }
  ],
  "source": "supabase"
}
```

**Error Responses:**
- `404`: Media not found
- `400`: Invalid ig_media_id

---

### 3. PUT /api/media/[ig_media_id]/notes

Update or create video notes for a media item. Uses upsert logic (creates if doesn't exist, updates if exists).

**URL Parameters:**
- `ig_media_id`: The Instagram media ID

**Request Body:** (all fields optional)
```json
{
  "hook_type": "tutorial",
  "hook_clarity": 5,
  "time_to_context_s": 2,
  "pacing_rating": 5,
  "scene_changes_first3s": 4,
  "subtitles": true,
  "cta_type": "save",
  "share_angle": "educational",
  "topic_tag": "color-grading",
  "novelty_score": 5,
  "freeform_notes": "Before/after transformation is highly engaging..."
}
```

**Field Validations:**
- `hook_clarity`: Number between 1-5
- `pacing_rating`: Number between 1-5
- `novelty_score`: Number between 1-5
- `time_to_context_s`: Number (seconds)
- `scene_changes_first3s`: Number (count)
- `subtitles`: Boolean

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "note-1",
    "ig_media_id": "18012345678901234",
    "hook_type": "tutorial",
    // ... all fields
    "updated_at": "2024-01-20T15:30:00Z"
  },
  "source": "supabase"
}
```

**Error Responses:**
- `404`: Media not found
- `400`: Invalid field values
- `400`: Missing ig_media_id

---

### 4. PUT /api/media/[ig_media_id]/metric-notes

Update or create a metric-specific note for a media item.

**URL Parameters:**
- `ig_media_id`: The Instagram media ID

**Request Body:**
```json
{
  "metric_name": "engagement_rate",
  "note": "Highest engagement rate due to educational value and transformation format."
}
```

**Valid Metric Names:**
- `plays`
- `reach`
- `impressions`
- `likes`
- `comments`
- `saves`
- `shares`
- `like_rate`
- `comment_rate`
- `save_rate`
- `share_rate`
- `engagement_rate`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "metric-note-1",
    "ig_media_id": "18012345678901234",
    "metric_name": "engagement_rate",
    "note": "Highest engagement rate due to...",
    "updated_at": "2024-01-20T15:30:00Z"
  },
  "source": "supabase"
}
```

**Error Responses:**
- `404`: Media not found
- `400`: Invalid metric_name
- `400`: Missing required fields

---

### 5. GET /api/export

Export all media data with metrics and notes in JSON or CSV format.

**Query Parameters:**
- `format` (optional): Export format
  - Options: `json`, `csv`
  - Default: `json`

**Response (JSON format):**
```json
{
  "data": [
    {
      // Media with metrics
      "ig_media_id": "18012345678901234",
      "media_type": "VIDEO",
      "posted_at": "2024-01-15T14:30:00Z",
      // ... all metrics
      "video_notes": {
        // Video notes object or null
      },
      "metric_notes": [
        // Array of metric notes
      ]
    }
  ],
  "count": 8,
  "exported_at": "2024-01-20T16:00:00Z"
}
```

**Response (CSV format):**
Returns a CSV file with flattened data structure including:
- All media fields
- All metric fields
- Video note fields (flattened)
- Metric notes summary (concatenated)

CSV includes headers:
```
ig_media_id,media_type,posted_at,caption,permalink,plays,reach,impressions,likes,comments,saves,shares,like_rate,comment_rate,save_rate,share_rate,engagement_rate,has_notes,hook_type,hook_clarity,time_to_context_s,pacing_rating,scene_changes_first3s,subtitles,cta_type,share_angle,topic_tag,novelty_score,freeform_notes,metric_notes_count,metric_notes_summary
```

**Example Requests:**
```bash
# Export as JSON
GET /api/export?format=json

# Export as CSV
GET /api/export?format=csv
```

---

### 6. POST /api/media/seed

Seed the database with sample data for development and testing. **Only works in development mode** (`NODE_ENV !== 'production'`).

**Request:** No body required

**Response:**
```json
{
  "success": true,
  "message": "Database seeded successfully",
  "data": {
    "media_count": 8,
    "snapshots_count": 8,
    "video_notes_count": 5,
    "metric_notes_count": 4,
    "tags_count": 7
  }
}
```

**What it seeds:**
- Default Instagram account
- 8 sample media items
- Metric snapshots for each media
- Video notes for selected media
- Metric notes for selected media
- Sample tags and media-tag associations

**Error Responses:**
- `403`: Production environment (seeding not allowed)
- `400`: Supabase not configured

---

## Error Handling

All API routes follow consistent error handling patterns:

**Error Response Format:**
```json
{
  "error": "Error message description"
}
```

**HTTP Status Codes:**
- `200`: Success
- `400`: Bad Request (invalid parameters, validation errors)
- `403`: Forbidden (e.g., seeding in production)
- `404`: Not Found (media doesn't exist)
- `500`: Internal Server Error (database errors, unexpected errors)

---

## Development vs Production

### Mock Data Mode (Development)
When Supabase environment variables are not configured:
- All routes return mock data from `/src/lib/mock-data.ts`
- Write operations (PUT, POST) are simulated and return success
- Responses include `"source": "mock"` field
- 8 sample videos with realistic metrics and notes

### Supabase Mode (Production)
When Supabase is configured:
- All routes connect to real Supabase database
- Data is persisted to PostgreSQL
- Responses include `"source": "supabase"` field
- Full CRUD operations supported

---

## Usage Examples

### Fetch and Display Media List
```typescript
const response = await fetch('/api/media?sort=engagement_rate&order=desc')
const { data, count } = await response.json()
// data contains array of media with metrics
```

### Get Media Details
```typescript
const response = await fetch(`/api/media/${igMediaId}`)
const { media, metricSnapshots, videoNotes, metricNotes } = await response.json()
// Use for detail page with charts and notes
```

### Update Video Notes
```typescript
const response = await fetch(`/api/media/${igMediaId}/notes`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    hook_type: 'tutorial',
    hook_clarity: 5,
    pacing_rating: 5,
    freeform_notes: 'Excellent tutorial format...'
  })
})
const { success, data } = await response.json()
```

### Add Metric Note
```typescript
const response = await fetch(`/api/media/${igMediaId}/metric-notes`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    metric_name: 'save_rate',
    note: 'High save rate indicates reference value'
  })
})
```

### Export Data
```typescript
// JSON export
const response = await fetch('/api/export?format=json')
const { data, exported_at } = await response.json()

// CSV download
window.location.href = '/api/export?format=csv'
```

### Seed Database (Development)
```typescript
const response = await fetch('/api/media/seed', { method: 'POST' })
const { success, message, data } = await response.json()
```

---

## File Structure

```
src/app/api/
├── export/
│   └── route.ts                    # GET /api/export
├── media/
│   ├── route.ts                    # GET /api/media
│   ├── [ig_media_id]/
│   │   ├── route.ts               # GET /api/media/[ig_media_id]
│   │   ├── notes/
│   │   │   └── route.ts           # PUT /api/media/[ig_media_id]/notes
│   │   └── metric-notes/
│   │       └── route.ts           # PUT /api/media/[ig_media_id]/metric-notes
│   └── seed/
│       └── route.ts                # POST /api/media/seed

src/lib/
├── supabase.ts                     # Supabase client configuration
└── mock-data.ts                    # Mock data for development

src/types/
└── database.ts                     # TypeScript types
```

---

## Next Steps

To use these APIs in your frontend:

1. **Setup Environment Variables** (for production):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

2. **Seed Development Data** (optional):
   ```bash
   curl -X POST http://localhost:3000/api/media/seed
   ```

3. **Build Dashboard Components**:
   - Media list table (using GET /api/media)
   - Media detail page (using GET /api/media/[ig_media_id])
   - Note editor forms (using PUT routes)
   - Export button (using GET /api/export)

4. **Test with Mock Data**:
   - Run without Supabase env vars
   - All routes work with realistic mock data
   - Perfect for UI development and testing

---

## Notes

- All routes support CORS by default (Next.js Route Handlers)
- All timestamps are in ISO 8601 format
- Numeric rates are stored as percentages (e.g., 7.49 = 7.49%)
- All database operations use proper error handling
- Mock data provides 8 sample videos with varied metrics
- Seed route is development-only for safety
