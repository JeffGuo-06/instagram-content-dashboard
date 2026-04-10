# Video Detail Page

## Overview
Editorial/Magazine aesthetic video analytics page with a cinematic, dark theme for deep-diving into Instagram video performance.

## Features

### Left Column - Video Information
1. **Video Preview**
   - Large thumbnail display (9:16 aspect ratio)
   - Placeholder with play icon when no thumbnail available
   - Responsive design with max-width constraint

2. **Caption Display**
   - Full caption with smart expand/collapse for long text (>200 chars)
   - Preserves line breaks and formatting
   - Smooth transition animation

3. **Post Metadata**
   - Media type badge with amber accent
   - Formatted posted date
   - Responsive badge layout

4. **Performance Metrics Grid**
   - 8 key metrics in responsive 2-column grid:
     - Plays, Reach, Impressions (raw counts)
     - Likes, Comments, Saves, Shares (with rate percentages)
     - Engagement Rate (highlighted)
   - Each metric card includes:
     - Formatted number display (K/M abbreviations)
     - Rate percentage when applicable
     - Per-metric note input field
     - Hover effects with scale animation
   - Special highlight styling for engagement rate

### Right Column - Notes Editor
Comprehensive structured analysis form with 5 sections:

1. **Hook Analysis**
   - Hook type dropdown (question, bold_claim, pattern_interrupt, story, statistic)
   - Hook clarity slider (1-5 scale)
   - Time to context input (seconds)

2. **Pacing & Structure**
   - Pacing rating slider (1-5 scale)
   - Scene changes counter (first 3 seconds)
   - Subtitles toggle switch

3. **CTA Section**
   - CTA type dropdown (none, follow, comment, share, save, link)

4. **Content Analysis**
   - Share angle text input (why would someone share?)
   - Topic tag text input
   - Novelty score slider (1-5 scale)

5. **General Notes**
   - Large freeform textarea
   - 6-row default height
   - Auto-resize support

### Custom UI Components

#### Slider Component
- Custom-styled range slider with amber accent
- Visual feedback with glow on thumb
- Numeric indicators below slider
- Active value highlighted in amber
- Smooth transitions

#### Toggle Component
- Clean switch design
- Amber active state
- Focus ring for accessibility
- Smooth slide animation

#### MetricCard Component
- Reusable card for metric display
- Optional rate percentage
- Highlight variant for special metrics
- Per-metric note input
- Hover scale effect

### Interactions & Animations

1. **Page Load**
   - Staggered entrance animations
   - Smooth fade-in + slide-up effect
   - Sequential delays for visual hierarchy

2. **Save Functionality**
   - Three states: default, saving, success
   - Loading spinner during save
   - Success checkmark feedback
   - Auto-reset after 3 seconds
   - Console logging for debugging

3. **Custom Scrollbar**
   - Amber-themed scrollbar in right column
   - Smooth scroll behavior
   - Styled webkit scrollbar

## Design System

### Colors
- Background: `#0a0a0a`
- Accent/Primary: `#d4a574` (warm amber/gold)
- Accent Hover: `#e4b584`
- Card Background: `#1f2937` (gray-800)
- Border: `#374151` (gray-700)

### Typography
- Headings: Playfair Display (serif, editorial feel)
- Body/UI: DM Sans (clean, readable sans-serif)

### Spacing & Layout
- Max width: 1800px
- Two-column grid: 1:1 ratio on desktop
- Responsive: stacks to single column on mobile
- Sticky right column on desktop
- Max height constraint with scroll

## Data Flow

### Current Implementation (MVP)
- Uses mock data from `MOCK_VIDEO_DATA` constant
- All form state managed locally with React hooks
- Save operation simulates API call with 1s delay
- Console logs save data for debugging

### Future Integration
Replace mock data with:
```typescript
// Fetch video data
const { data: videoData } = await supabase
  .from('v_media_latest_metrics')
  .select('*')
  .eq('ig_media_id', params.ig_media_id)
  .single()

// Fetch existing notes
const { data: existingNotes } = await supabase
  .from('video_notes')
  .select('*')
  .eq('ig_media_id', params.ig_media_id)
  .maybeSingle()

// Fetch metric notes
const { data: existingMetricNotes } = await supabase
  .from('metric_notes')
  .select('*')
  .eq('ig_media_id', params.ig_media_id)

// On save, upsert video_notes and metric_notes
```

## Usage

Access the page via dynamic route:
```
/video/[ig_media_id]
```

Example:
```
/video/18012345678901234
```

## Performance Considerations

1. **Client-side rendering**: Uses 'use client' for interactivity
2. **Lazy animations**: Only trigger after mount to prevent SSR issues
3. **Optimized re-renders**: Minimal state updates
4. **Sticky positioning**: Right column uses CSS sticky for performance

## Accessibility

- Semantic HTML structure
- Focus rings on interactive elements
- Color contrast meets WCAG AA standards
- Keyboard navigation supported
- Label associations for form inputs
