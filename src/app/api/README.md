# API Routes - Quick Reference

All API routes for the Instagram Video Analytics Dashboard.

## Quick Start

### 1. Configure Environment
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
INSTAGRAM_ACCESS_TOKEN=your_instagram_token
```

### 2. Sync Instagram Data
```bash
# Sync media and metrics from Instagram
curl -X POST http://localhost:3000/api/sync
```

### 3. View Data
```bash
curl http://localhost:3000/api/media
```

---

## Available Routes

### Sync Instagram Data
```
GET /api/sync
  # Check if Instagram is configured and get account info

POST /api/sync
  # Sync all media and metrics from Instagram to Supabase
```

### Refresh Metrics Only
```
POST /api/sync/metrics
  # Refresh metrics for existing media (doesn't fetch new media)
```

### Media List
```
GET /api/media
  ?sort=posted_at|plays|engagement_rate
  &order=asc|desc
  &has_notes=true|false
  &media_type=REEL|VIDEO
  &search=keyword
```

### Media Detail
```
GET /api/media/[ig_media_id]
```

### Update Video Notes
```
PUT /api/media/[ig_media_id]/notes
Content-Type: application/json

{
  "hook_type": "tutorial",
  "hook_clarity": 5,
  "pacing_rating": 5,
  "subtitles": true,
  "freeform_notes": "..."
}
```

### Update Metric Note
```
PUT /api/media/[ig_media_id]/metric-notes
Content-Type: application/json

{
  "metric_name": "engagement_rate",
  "note": "Analysis of why this metric performed this way"
}
```

### Export Data
```
GET /api/export?format=json|csv
```

---

## Response Format

All responses follow this format:

```json
{
  "data": [...],
  "count": 10
}
```

Error responses:
```json
{
  "error": "Error message"
}
```

---

## File Structure

```
api/
├── export/
│   └── route.ts              # Export endpoint
├── media/
│   ├── route.ts              # List media
│   └── [ig_media_id]/
│       ├── route.ts         # Get single media
│       ├── notes/
│       │   └── route.ts     # Update video notes
│       └── metric-notes/
│           └── route.ts     # Update metric notes
├── sync/
│   ├── route.ts              # Sync from Instagram
│   └── metrics/
│       └── route.ts          # Refresh metrics only
└── README.md                 # This file
```

---

## Testing

### Check Instagram Connection
```bash
curl http://localhost:3000/api/sync
```

### Sync Data from Instagram
```bash
curl -X POST http://localhost:3000/api/sync
```

### Test Media List
```bash
curl http://localhost:3000/api/media
curl "http://localhost:3000/api/media?sort=engagement_rate&order=desc"
curl "http://localhost:3000/api/media?has_notes=true"
```

### Test Media Detail
```bash
# Use any ig_media_id from the list response
curl http://localhost:3000/api/media/18012345678901234
```

### Test Update Notes
```bash
curl -X PUT http://localhost:3000/api/media/18012345678901234/notes \
  -H "Content-Type: application/json" \
  -d '{"hook_type":"tutorial","hook_clarity":5}'
```

### Test Export
```bash
# JSON
curl http://localhost:3000/api/export?format=json

# CSV
curl http://localhost:3000/api/export?format=csv > export.csv
```

### Refresh Metrics
```bash
curl -X POST http://localhost:3000/api/sync/metrics
```

---

## Error Handling

Common status codes:
- `200` - Success
- `400` - Bad request / validation error
- `404` - Not found
- `500` - Server error

---

## Getting an Instagram Access Token

1. Go to [Meta Developer Portal](https://developers.facebook.com)
2. Create a new app or use an existing one
3. Add the "Instagram Graph API" product
4. Connect your Instagram Business/Creator account
5. Generate a User Access Token with required permissions:
   - `instagram_basic`
   - `instagram_content_publish` (optional)
   - `pages_read_engagement`
6. For long-lived tokens, exchange your short-lived token

---

## See Also

- [Database Types](../../types/database.ts)
- [Instagram Client](../../lib/instagram.ts)
- [Supabase Client](../../lib/supabase.ts)
