# Video Detail Page - Implementation Guide

## File Location
`/Users/jeffguo/Desktop/GitHub/instagram-content-dashboard/src/app/video/[ig_media_id]/page.tsx`

## Overview
A production-ready video analytics detail page built with Next.js 14, TypeScript, and Tailwind CSS. Features an editorial/magazine aesthetic with a cinematic dark theme.

## Key Features Implemented

### 1. Two-Column Responsive Layout
- **Left Column**: Video information and metrics
- **Right Column**: Structured notes editor (sticky on desktop)
- Responsive: stacks on mobile, side-by-side on desktop (1800px max-width)

### 2. Video Information Panel (Left)

#### Video Thumbnail
- 9:16 aspect ratio container
- Gradient placeholder with play icon when no thumbnail
- Centered display with max-width constraint

#### Caption Display
- Smart expand/collapse for captions > 200 characters
- Preserves original formatting with `whitespace-pre-wrap`
- Smooth toggle animation

#### Post Metadata
- Media type badge with amber accent
- Human-readable date formatting
- Responsive flex layout

#### Performance Metrics (8 Cards)
Each metric card includes:
- **Large formatted number** (K/M abbreviations)
- **Rate percentage** (for engagement metrics)
- **Per-metric note input** - Small textarea for observations like "Skip rate high because weak hook"
- **Hover animations** - Scale effect on hover
- **Special highlight** - Engagement rate card uses amber accent

Metrics displayed:
1. Plays
2. Reach
3. Impressions
4. Likes (+ like rate %)
5. Comments (+ comment rate %)
6. Saves (+ save rate %)
7. Shares (+ share rate %)
8. Engagement Rate (highlighted)

### 3. Notes Editor (Right Column)

#### Section 1: Hook Analysis
- **Hook Type Dropdown**: question, bold_claim, pattern_interrupt, story, statistic
- **Hook Clarity Slider**: 1-5 scale with custom styling
- **Time to Context**: Number input for seconds

#### Section 2: Pacing & Structure
- **Pacing Rating Slider**: 1-5 scale
- **Scene Changes**: Number input for first 3 seconds
- **Has Subtitles**: Custom toggle switch

#### Section 3: CTA
- **CTA Type Dropdown**: none, follow, comment, share, save, link

#### Section 4: Content Analysis
- **Share Angle**: Text input - "Why would someone share this?"
- **Topic Tag**: Text input for categorization
- **Novelty Score Slider**: 1-5 scale

#### Section 5: General Notes
- **Freeform Textarea**: 6 rows, expandable
- Placeholder: "Overall observations, insights, and analysis..."

### 4. Custom UI Components

#### Slider Component
```typescript
<Slider value={3} onChange={(val) => {}} min={1} max={5} />
```
Features:
- Custom amber gradient track
- Large circular thumb with glow effect
- Numeric indicators (1-5) below slider
- Active number highlighted in amber
- Smooth hover transitions

#### Toggle Component
```typescript
<Toggle checked={false} onChange={(val) => {}} />
```
Features:
- Clean switch design (11px wide, 6px tall)
- Amber background when active
- Smooth slide animation
- Focus ring for accessibility

#### MetricCard Component
```typescript
<MetricCard
  label="Likes"
  value="890"
  rate={7.2}
  metricKey="likes"
  note={note}
  onNoteChange={(val) => {}}
/>
```
Features:
- Flexible card design
- Optional rate display
- Integrated note input
- Hover scale effect
- Highlight variant for special metrics

### 5. Animations & Interactions

#### Page Load Animation
- Staggered entrance with `mounted` state
- Each section fades in + slides up
- Sequential delays: 0ms, 100ms, 200ms, 300ms, 400ms, 500ms
- Opacity 0→1, translateY -4px→0

#### Save Button States
1. **Default**: Amber background, "Save Analysis" text
2. **Saving**: Loading spinner, "Saving..." text
3. **Success**: Green background, checkmark icon, "Saved!" text
4. Auto-resets to default after 3 seconds

#### Custom Scrollbar
- 8px width
- Amber thumb (#d4a574)
- Smooth hover state
- Applied to right column overflow

#### Hover Effects
- Metric cards: scale(1.02) + border color change
- Inputs: border color to amber on focus
- Buttons: shadow + background lightening

## Design System Details

### Color Palette
```css
Background: #0a0a0a (deep black)
Accent: #d4a574 (warm amber/gold)
Accent Hover: #e4b584 (lighter amber)
Card BG: linear-gradient(from-gray-900 to-gray-800)
Border: #374151 (gray-700)
Border Hover: #4b5563 (gray-600)
Text Primary: #f3f4f6 (gray-100)
Text Secondary: #9ca3af (gray-400)
```

### Typography
```css
Headings: Playfair Display (serif)
  - Sizes: 4xl (h1), 2xl (section), xl (subsection)
  - Weights: 400, 500, 600, 700

Body/UI: DM Sans (sans-serif)
  - Sizes: sm, base, lg
  - Weights: 400, 500, 600, 700
```

### Spacing Scale
- Container padding: 6 (24px)
- Section gaps: 6-8 (24-32px)
- Card padding: 4-6 (16-24px)
- Input padding: 2.5 (10px)

## Data Types

### VideoNotesForm Interface
```typescript
interface VideoNotesForm {
  hook_type: HookType | null
  hook_clarity: number (1-5)
  time_to_context_s: number
  pacing_rating: number (1-5)
  scene_changes_first3s: number
  subtitles: boolean
  cta_type: CTAType
  share_angle: string
  topic_tag: string
  novelty_score: number (1-5)
  freeform_notes: string
}
```

### MetricNoteForm Interface
```typescript
interface MetricNoteForm {
  plays: string
  reach: string
  impressions: string
  likes: string
  comments: string
  saves: string
  shares: string
}
```

## Mock Data

The page currently uses mock data for MVP:
- Video with ~15K plays, 12K reach, 890 likes
- Long caption demonstrating expand/collapse
- All metrics populated with realistic values
- Posted date: January 15, 2026

## Integration Points

### To Connect to Supabase:

1. **Fetch video data** in `page.tsx`:
```typescript
const supabase = createClient()
const { data } = await supabase
  .from('v_media_latest_metrics')
  .select('*')
  .eq('ig_media_id', params.ig_media_id)
  .single()
```

2. **Fetch existing notes**:
```typescript
const { data: notes } = await supabase
  .from('video_notes')
  .select('*')
  .eq('ig_media_id', params.ig_media_id)
  .maybeSingle()
```

3. **Fetch metric notes**:
```typescript
const { data: metricNotes } = await supabase
  .from('metric_notes')
  .select('*')
  .eq('ig_media_id', params.ig_media_id)
```

4. **Save handler**:
```typescript
const handleSave = async () => {
  // Upsert video_notes
  await supabase
    .from('video_notes')
    .upsert({
      ig_media_id: params.ig_media_id,
      ...videoNotes
    })

  // Upsert metric_notes (one per metric with a note)
  for (const [metric, note] of Object.entries(metricNotes)) {
    if (note.trim()) {
      await supabase
        .from('metric_notes')
        .upsert({
          ig_media_id: params.ig_media_id,
          metric_name: metric,
          note: note
        })
    }
  }
}
```

## Testing Checklist

- [ ] Navigate to `/video/[any-id]` - page renders
- [ ] Caption expand/collapse works for long text
- [ ] All 8 metric cards display correctly
- [ ] Per-metric note inputs are editable
- [ ] Hook type dropdown has 5 options
- [ ] All 3 sliders work smoothly (1-5 range)
- [ ] Subtitles toggle switches correctly
- [ ] CTA type dropdown has 6 options
- [ ] Text inputs accept and display input
- [ ] Freeform notes textarea expands
- [ ] Save button shows loading state
- [ ] Save button shows success state
- [ ] Save button auto-resets after 3s
- [ ] Responsive layout stacks on mobile
- [ ] Right column is sticky on desktop
- [ ] Animations trigger on page load
- [ ] Hover effects work on all interactive elements
- [ ] Custom scrollbar appears in right column

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Notes

- Client-side rendered ('use client')
- Minimal state updates (local state only)
- CSS-based animations (GPU accelerated)
- Sticky positioning (no JS scroll listeners)
- Optimized re-renders with proper key usage

## Future Enhancements

1. **Auto-save**: Debounced save on input change
2. **Revision history**: Track changes over time
3. **AI suggestions**: Auto-populate notes based on metrics
4. **Comparison view**: Compare against similar videos
5. **Export**: Download analysis as PDF
6. **Collaboration**: Share notes with team members
7. **Video playback**: Embed actual Instagram video
8. **Timestamp notes**: Add notes at specific video timestamps
9. **Template library**: Pre-fill with analysis templates
10. **Bulk operations**: Apply notes to multiple videos

## Files Created

1. `/src/app/video/[ig_media_id]/page.tsx` - Main page component (650+ lines)
2. `/src/app/video/[ig_media_id]/README.md` - Component documentation
3. `/VIDEO_DETAIL_PAGE_GUIDE.md` - This comprehensive guide

## Dependencies Used

- React 19.2.3 (hooks: useState, useEffect)
- Next.js 16.1.6 (App Router, dynamic routes)
- TypeScript 5 (full type safety)
- Tailwind CSS 4 (utility classes)
- Google Fonts (Playfair Display, DM Sans)

## Code Quality

- ✅ Full TypeScript coverage
- ✅ Proper type imports from @/types/database
- ✅ Component extraction (MetricCard, Slider, Toggle)
- ✅ Consistent naming conventions
- ✅ Clean separation of concerns
- ✅ Accessible HTML structure
- ✅ Responsive design
- ✅ Production-ready code

---

**Status**: Ready for testing and integration
**Last Updated**: January 29, 2026
