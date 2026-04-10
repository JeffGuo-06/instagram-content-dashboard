# Quick Start - Video Detail Page

## Start Development Server

```bash
npm run dev
```

Then navigate to: `http://localhost:3000/video/18012345678901234`

## What You'll See

### Left Column
- **Video Preview**: Large placeholder with play icon (9:16 aspect ratio)
- **Caption**: Expandable long caption with "Show more/less" button
- **Metadata**: VIDEO badge + Posted date (January 15, 2026)
- **8 Metric Cards**:
  - Plays: 15.4K
  - Reach: 12.4K
  - Impressions: 18.9K
  - Likes: 890 (7.20% rate)
  - Comments: 45 (0.36% rate)
  - Saves: 234 (1.89% rate)
  - Shares: 123 (0.99% rate)
  - Engagement Rate: 10.44% ⭐ (highlighted)

Each metric card has a small input field below it for adding specific notes like:
- "High skip rate - weak hook"
- "Good save rate - valuable content"
- "Low comment rate - need CTA"

### Right Column (Sticky)
Structured notes editor with 5 sections:

1. **Hook Analysis**
   - Dropdown: Select hook type
   - Slider: Rate hook clarity (1-5)
   - Input: Time to context in seconds

2. **Pacing & Structure**
   - Slider: Rate pacing (1-5)
   - Input: Scene changes in first 3s
   - Toggle: Has subtitles?

3. **Call to Action**
   - Dropdown: Select CTA type

4. **Content Analysis**
   - Input: Share angle
   - Input: Topic tag
   - Slider: Novelty score (1-5)

5. **General Notes**
   - Large textarea: Overall observations

**Save Button** at bottom:
- Click to save (shows loading spinner)
- Success state with checkmark
- Auto-resets after 3 seconds
- Console logs the saved data

## Interactive Elements to Try

### Sliders
- Drag the thumb or click on the track
- Watch the numbers highlight as you move
- Notice the smooth amber glow effect

### Toggle
- Click to switch subtitles on/off
- Smooth slide animation
- Amber active state

### Dropdowns
- Hook Type: 5 options
- CTA Type: 6 options
- Clean dark theme styling

### Save Flow
1. Fill in some notes
2. Click "Save Analysis"
3. Button shows loading spinner
4. After 1 second, shows success (green + checkmark)
5. After 3 more seconds, resets to default
6. Check console for logged data

## Animations to Notice

### Page Load
- Sections fade in sequentially
- Smooth slide-up effect
- Staggered delays create visual flow

### Hover Effects
- Metric cards scale up slightly
- Border color changes
- Smooth transitions

### Focus States
- Inputs get amber border on focus
- Sliders show glow on thumb
- Toggle shows focus ring

## Responsive Testing

### Desktop (>1024px)
- Two columns side-by-side
- Right column is sticky
- Max width 1800px

### Tablet (768-1024px)
- Columns start to stack
- Metrics stay 2-column grid

### Mobile (<768px)
- Single column layout
- Metrics stack to 1 column
- Sticky behavior disabled

## Mock Data Details

The page uses realistic mock data:
- Instagram media ID: 18012345678901234
- Posted: January 15, 2026
- ~15K plays, ~12K reach
- Good engagement rate (10.44%)
- Long caption to test expand/collapse

## Console Output

When you click Save, you'll see:
```
Saving video notes: {
  hook_type: "question",
  hook_clarity: 4,
  time_to_context_s: 3,
  pacing_rating: 5,
  scene_changes_first3s: 2,
  subtitles: true,
  cta_type: "comment",
  share_angle: "Educational value",
  topic_tag: "tutorial",
  novelty_score: 4,
  freeform_notes: "Strong hook with good pacing..."
}

Saving metric notes: {
  plays: "",
  reach: "",
  impressions: "",
  likes: "Good engagement",
  comments: "",
  saves: "High save rate indicates value",
  shares: ""
}
```

## File Structure

```
src/app/video/[ig_media_id]/
├── page.tsx          # Main component (650+ lines)
└── README.md         # Component documentation

Types referenced:
src/types/database.ts
├── VideoNotes        # Video analysis notes type
├── MetricNote        # Per-metric note type
└── MediaWithMetrics  # Video data with metrics
```

## Common Issues & Solutions

### Issue: Fonts not loading
**Solution**: Make sure layout.tsx has Playfair_Display and DM_Sans imports

### Issue: Styles not applying
**Solution**: Check that globals.css has font-playfair and font-dm-sans utilities

### Issue: Page not found
**Solution**: Make sure you're using the correct URL format: `/video/[any-id]`

### Issue: TypeScript errors
**Solution**: Check that @/types/database.ts exists and exports the correct types

## Next Steps

1. **Test with real data**: Replace MOCK_VIDEO_DATA with Supabase fetch
2. **Add persistence**: Implement actual save to database
3. **Add validation**: Ensure required fields are filled
4. **Add loading states**: Show skeleton while fetching data
5. **Add error handling**: Handle missing videos gracefully
6. **Add navigation**: Link back to dashboard with video list

## Development Tips

- Open browser DevTools to see console logs
- Use React DevTools to inspect component state
- Try different viewport sizes to test responsive design
- Test keyboard navigation (Tab, Enter, Space)
- Test with different video IDs in the URL

---

**Ready to start?** Run `npm run dev` and open `http://localhost:3000/video/18012345678901234`
