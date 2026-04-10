# Getting Started with the Instagram Analytics API

This guide will help you get started using the Instagram Video Analytics Dashboard API routes.

## Prerequisites

- Node.js 18+ installed
- Next.js 14 project set up (already done)
- Optional: Supabase account and project

---

## Step 1: Start the Development Server

```bash
npm install
npm run dev
```

The server will start at `http://localhost:3000`.

---

## Step 2: Choose Your Data Mode

### Option A: Mock Data Mode (Fastest - No Setup Required)

Perfect for development and UI building.

**What you get:**
- 8 sample Instagram videos with realistic metrics
- Variety of content types (REELs, VIDEOs)
- Some videos with notes, some without
- Realistic engagement rates and metrics
- Instant responses, no database needed

**How to use:**
Simply don't set Supabase environment variables. The API will automatically use mock data.

**Test it:**
```bash
curl http://localhost:3000/api/media
```

You should see JSON with 8 sample videos and `"source": "mock"`.

---

### Option B: Supabase Mode (Full Database)

For production use and data persistence.

**Setup:**

1. Create a Supabase project at https://supabase.com

2. Create the database schema (run these SQL commands in Supabase SQL Editor):

```sql
-- See your PLAN.md or database schema documentation for full SQL
-- Key tables: ig_accounts, ig_media, ig_metric_snapshots, video_notes, metric_notes, tags, media_tags
```

3. Set environment variables:

Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

4. Restart the dev server:
```bash
npm run dev
```

5. Seed sample data (optional, development only):
```bash
curl -X POST http://localhost:3000/api/media/seed
```

**Test it:**
```bash
curl http://localhost:3000/api/media
```

You should see `"source": "supabase"`.

---

## Step 3: Test the API Endpoints

### Get All Media

```bash
# Basic request
curl http://localhost:3000/api/media

# Sort by engagement rate
curl "http://localhost:3000/api/media?sort=engagement_rate&order=desc"

# Filter videos with notes
curl "http://localhost:3000/api/media?has_notes=true"

# Search captions
curl "http://localhost:3000/api/media?search=tutorial"

# Filter by media type
curl "http://localhost:3000/api/media?media_type=REEL"

# Combine filters
curl "http://localhost:3000/api/media?media_type=REEL&has_notes=true&sort=plays&order=desc"
```

### Get Media Details

```bash
# Get details for a specific video
# Replace with actual ig_media_id from the list
curl http://localhost:3000/api/media/18012345678901234
```

### Update Video Notes

```bash
curl -X PUT http://localhost:3000/api/media/18012345678901234/notes \
  -H "Content-Type: application/json" \
  -d '{
    "hook_type": "tutorial",
    "hook_clarity": 5,
    "pacing_rating": 5,
    "subtitles": true,
    "freeform_notes": "Excellent tutorial format with clear structure"
  }'
```

### Add Metric-Specific Notes

```bash
curl -X PUT http://localhost:3000/api/media/18012345678901234/metric-notes \
  -H "Content-Type: application/json" \
  -d '{
    "metric_name": "engagement_rate",
    "note": "High engagement due to educational value and clear CTA"
  }'
```

### Export Data

```bash
# Export as JSON
curl "http://localhost:3000/api/export?format=json" > export.json

# Export as CSV
curl "http://localhost:3000/api/export?format=csv" > export.csv
```

---

## Step 4: Use in Your Frontend

### React Component Example

```typescript
'use client'

import { useEffect, useState } from 'react'
import { MediaWithMetrics } from '@/types/database'

export default function MediaList() {
  const [media, setMedia] = useState<MediaWithMetrics[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMedia() {
      try {
        const res = await fetch('/api/media?sort=engagement_rate&order=desc')
        const data = await res.json()
        setMedia(data.data)
      } catch (error) {
        console.error('Error fetching media:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMedia()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <h1>Top Performing Videos</h1>
      {media.map((item) => (
        <div key={item.ig_media_id}>
          <h2>{item.caption?.substring(0, 50)}...</h2>
          <p>Engagement Rate: {item.engagement_rate}%</p>
          <p>Plays: {item.plays?.toLocaleString()}</p>
        </div>
      ))}
    </div>
  )
}
```

### Update Notes Example

```typescript
async function updateNotes(igMediaId: string, notes: any) {
  const res = await fetch(`/api/media/${igMediaId}/notes`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(notes),
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error)
  }

  return res.json()
}

// Usage
await updateNotes('18012345678901234', {
  hook_type: 'tutorial',
  hook_clarity: 5,
  freeform_notes: 'Great tutorial format!'
})
```

### Server Component Example (Next.js 14)

```typescript
// app/dashboard/page.tsx
import { MediaWithMetrics } from '@/types/database'

async function getMedia() {
  const res = await fetch('http://localhost:3000/api/media', {
    cache: 'no-store', // or { next: { revalidate: 60 } }
  })
  const data = await res.json()
  return data.data as MediaWithMetrics[]
}

export default async function DashboardPage() {
  const media = await getMedia()

  return (
    <div>
      <h1>Dashboard</h1>
      {media.map((item) => (
        <div key={item.ig_media_id}>
          {/* Render media item */}
        </div>
      ))}
    </div>
  )
}
```

---

## Step 5: Build Your Dashboard UI

Now you can build the frontend components:

### Recommended Pages

1. **Dashboard / Media List** (`/dashboard`)
   - Use `GET /api/media` with sort/filter options
   - Display table of all videos
   - Show key metrics and note status

2. **Video Detail Page** (`/video/[ig_media_id]`)
   - Use `GET /api/media/[ig_media_id]`
   - Show video info, metrics, trends (from snapshots)
   - Display and edit notes

3. **Notes Editor Component**
   - Form for video notes (hook type, ratings, etc.)
   - Form for metric-specific notes
   - Use `PUT /api/media/[ig_media_id]/notes`
   - Use `PUT /api/media/[ig_media_id]/metric-notes`

4. **Export Button**
   - Download as JSON or CSV
   - Link to `GET /api/export?format=csv`

---

## Common Workflows

### Workflow 1: View Top Performers

```typescript
const res = await fetch('/api/media?sort=engagement_rate&order=desc')
const { data } = await res.json()
// data[0] is the top performer
```

### Workflow 2: Analyze a Specific Video

```typescript
const res = await fetch(`/api/media/${igMediaId}`)
const { media, metricSnapshots, videoNotes, metricNotes } = await res.json()

// Use metricSnapshots to show trend chart
// Display videoNotes in a form
// List metricNotes with their specific insights
```

### Workflow 3: Add Analysis to a Video

```typescript
// Add structured notes
await fetch(`/api/media/${igMediaId}/notes`, {
  method: 'PUT',
  body: JSON.stringify({
    hook_type: 'question',
    hook_clarity: 4,
    pacing_rating: 5,
    subtitles: true,
    freeform_notes: 'Strong hook, good pacing...'
  })
})

// Add metric-specific insight
await fetch(`/api/media/${igMediaId}/metric-notes`, {
  method: 'PUT',
  body: JSON.stringify({
    metric_name: 'save_rate',
    note: 'High save rate due to actionable tips'
  })
})
```

### Workflow 4: Export for Analysis

```typescript
// Trigger CSV download
window.location.href = '/api/export?format=csv'

// Or fetch JSON for client-side processing
const res = await fetch('/api/export?format=json')
const { data } = await res.json()
// Process data for charts, ML, etc.
```

---

## TypeScript Types

All types are available in `/src/types/database.ts`:

```typescript
import {
  MediaWithMetrics,
  IgMedia,
  IgMetricSnapshot,
  VideoNotes,
  MetricNote,
  Tag
} from '@/types/database'
```

---

## Tips & Best Practices

1. **Start with Mock Data**: Build your UI without worrying about database setup
2. **Use TypeScript**: All routes have proper type definitions
3. **Error Handling**: All routes return consistent error formats
4. **Caching**: Consider using Next.js caching strategies for GET requests
5. **Validation**: API validates all inputs - check error responses
6. **Development**: Use the seed endpoint to quickly populate test data
7. **Production**: Set `NODE_ENV=production` to disable seed endpoint

---

## Troubleshooting

### "Supabase not configured" message
- This is normal if you haven't set up Supabase
- The API will use mock data automatically
- No action needed for development

### Empty data array
- In Supabase mode, run the seed endpoint first
- In mock mode, check that mock-data.ts is properly imported

### CORS errors
- Next.js Route Handlers support CORS by default
- If issues persist, check your client-side fetch configuration

### TypeScript errors
- Run `npm run build` to check for type issues
- Ensure all imports use `@/` path alias
- Check that database.ts types match your usage

---

## Next Steps

1. Build the dashboard UI components
2. Create the video detail page
3. Implement note editing forms
4. Add data visualization (charts for metric trends)
5. Implement real Instagram API integration
6. Set up automated metric syncing

---

## Resources

- [Full API Documentation](./API_DOCUMENTATION.md)
- [API Quick Reference](./src/app/api/README.md)
- [Database Schema](./PLAN.md)
- [Type Definitions](./src/types/database.ts)

---

## Need Help?

Check these files:
- API implementation: `/src/app/api/`
- Mock data: `/src/lib/mock-data.ts`
- Database client: `/src/lib/supabase.ts`
- Type definitions: `/src/types/database.ts`

Happy coding!
