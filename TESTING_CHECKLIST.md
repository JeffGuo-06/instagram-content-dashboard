# Video Detail Page - Testing Checklist

## Pre-Testing Setup

- [ ] Run `npm install` to ensure dependencies are installed
- [ ] Run `npm run dev` to start development server
- [ ] Navigate to `http://localhost:3000/video/18012345678901234`
- [ ] Open browser DevTools (F12) → Console tab
- [ ] Open browser DevTools → Network tab

## Visual Verification

### Layout & Responsiveness
- [ ] Page loads without errors
- [ ] Two-column layout displays on desktop (>1024px)
- [ ] Left column shows video info
- [ ] Right column shows notes editor
- [ ] Right column is sticky when scrolling
- [ ] Layout stacks to single column on mobile (<768px)
- [ ] Max width is 1800px (centered on large screens)
- [ ] All text is readable (no overflow or truncation)

### Typography
- [ ] Headings use Playfair Display (serif font)
- [ ] Body text uses DM Sans (sans-serif font)
- [ ] "Video Analysis" title is large and bold
- [ ] Section headings are amber colored (#d4a574)
- [ ] All text has proper contrast on dark background

### Colors
- [ ] Background is very dark (#0a0a0a)
- [ ] Accent color is warm amber (#d4a574)
- [ ] Cards have gradient background (gray-900 to gray-800)
- [ ] Borders are visible but subtle (gray-700)
- [ ] "Back to Dashboard" link is amber

## Left Column - Video Info

### Video Thumbnail
- [ ] Large container with 9:16 aspect ratio displays
- [ ] Gradient background visible (gray-900 to gray-800)
- [ ] Play icon SVG displays in center
- [ ] "Video Preview" text shows below icon
- [ ] Container has rounded corners

### Caption
- [ ] Caption text displays fully
- [ ] "Show more" button appears (caption is >200 chars)
- [ ] Clicking "Show more" expands caption
- [ ] Button text changes to "Show less"
- [ ] Clicking "Show less" collapses caption
- [ ] Smooth transition when expanding/collapsing

### Post Metadata
- [ ] "VIDEO" badge displays with amber accent
- [ ] Badge has rounded pill shape
- [ ] Posted date shows "January 15, 2026"
- [ ] Badge and date are on same line (responsive)

### Performance Metrics

#### Metric Cards Display
- [ ] 8 metric cards display in 2-column grid
- [ ] Cards: Plays, Reach, Impressions, Likes, Comments, Saves, Shares, Engagement Rate
- [ ] Each card has rounded corners
- [ ] Cards have subtle border
- [ ] Gradient background on each card

#### Metric Values
- [ ] Plays shows "15.4K"
- [ ] Reach shows "12.4K"
- [ ] Impressions shows "18.9K"
- [ ] Likes shows "890"
- [ ] Comments shows "45"
- [ ] Saves shows "234"
- [ ] Shares shows "123"
- [ ] Engagement Rate shows "10.44%"

#### Metric Rates
- [ ] Likes card shows "7.20%" in small amber text
- [ ] Comments card shows "0.36%"
- [ ] Saves card shows "1.89%"
- [ ] Shares card shows "0.99%"
- [ ] Rates are positioned in top-right of card

#### Engagement Rate Highlight
- [ ] Engagement Rate card has amber accent background
- [ ] Engagement Rate value is amber colored
- [ ] Engagement Rate card stands out from others

#### Per-Metric Notes
- [ ] Small input field appears under each metric value
- [ ] Placeholder text: "Add note..."
- [ ] Input has dark background
- [ ] Can type in each input field
- [ ] Text appears in gray
- [ ] Input border turns amber on focus

#### Metric Card Interactions
- [ ] Hovering over card scales it slightly (1.02)
- [ ] Border color lightens on hover
- [ ] Smooth transition (300ms)
- [ ] Cursor changes to default (not pointer)

## Right Column - Notes Editor

### Container
- [ ] Right column has dark gradient background
- [ ] Border around entire container
- [ ] Rounded corners
- [ ] Content is scrollable if too tall
- [ ] Custom amber scrollbar visible when scrolling
- [ ] Sticky positioning works on desktop

### Section 1: Hook Analysis

#### Hook Type Dropdown
- [ ] Label reads "Hook Type"
- [ ] Dropdown shows "Select hook type..." placeholder
- [ ] Clicking opens dropdown
- [ ] Options: Question, Bold Claim, Pattern Interrupt, Story, Statistic
- [ ] Selecting option updates value
- [ ] Dropdown has dark background
- [ ] Dropdown border turns amber on focus

#### Hook Clarity Slider
- [ ] Label reads "Hook Clarity: 3" (default)
- [ ] Slider track is visible
- [ ] Track has amber gradient fill (left side)
- [ ] Gray fill on right side
- [ ] Large circular thumb visible
- [ ] Thumb has glow effect
- [ ] Numbers 1-5 display below slider
- [ ] Number "3" is amber (active)
- [ ] Other numbers are gray
- [ ] Dragging thumb updates value
- [ ] Label updates with new value
- [ ] Active number changes to amber
- [ ] Clicking on track moves thumb

#### Time to Context Input
- [ ] Label reads "Time to Context (seconds)"
- [ ] Number input field visible
- [ ] Placeholder shows "0"
- [ ] Can type numbers
- [ ] Border turns amber on focus
- [ ] Dark background

### Section 2: Pacing & Structure

#### Pacing Rating Slider
- [ ] Label reads "Pacing Rating: 3" (default)
- [ ] Slider works same as Hook Clarity
- [ ] Numbers 1-5 below
- [ ] Smooth interaction

#### Scene Changes Input
- [ ] Label reads "Scene Changes in First 3s"
- [ ] Number input field visible
- [ ] Placeholder shows "0"
- [ ] Can type numbers
- [ ] Border turns amber on focus

#### Subtitles Toggle
- [ ] Label reads "Has Subtitles"
- [ ] Toggle switch visible on right side of label
- [ ] Switch is gray (off) by default
- [ ] Clicking switch turns it amber
- [ ] White circle slides from left to right
- [ ] Smooth slide animation (300ms)
- [ ] Clicking again turns it gray
- [ ] Circle slides back to left
- [ ] Focus ring appears when focused (keyboard)

### Section 3: CTA

#### CTA Type Dropdown
- [ ] Label reads "CTA Type"
- [ ] Dropdown shows "None" by default
- [ ] Clicking opens dropdown
- [ ] Options: None, Follow, Comment, Share, Save, Link
- [ ] Selecting option updates value
- [ ] Dark background, amber focus border

### Section 4: Content Analysis

#### Share Angle Input
- [ ] Label reads "Share Angle"
- [ ] Text input field visible
- [ ] Placeholder: "Why would someone share this?"
- [ ] Can type text
- [ ] Border turns amber on focus

#### Topic Tag Input
- [ ] Label reads "Topic Tag"
- [ ] Text input field visible
- [ ] Placeholder: "e.g., tutorial, behind-the-scenes"
- [ ] Can type text
- [ ] Border turns amber on focus

#### Novelty Score Slider
- [ ] Label reads "Novelty Score: 3" (default)
- [ ] Slider works same as other sliders
- [ ] Numbers 1-5 below
- [ ] Smooth interaction

### Section 5: General Notes

#### Freeform Textarea
- [ ] Label reads "General Notes"
- [ ] Large textarea visible (6 rows)
- [ ] Placeholder: "Overall observations, insights, and analysis..."
- [ ] Can type multiple lines
- [ ] Border turns amber on focus
- [ ] Text wraps properly
- [ ] Scrollable if content exceeds height

### Save Button

#### Default State
- [ ] Button at bottom of right column
- [ ] Full width
- [ ] Text reads "Save Analysis"
- [ ] Amber background (#d4a574)
- [ ] Dark text (good contrast)
- [ ] Rounded corners
- [ ] Large and prominent

#### Hover State
- [ ] Background lightens on hover
- [ ] Shadow appears (glow effect)
- [ ] Smooth transition
- [ ] Cursor changes to pointer

#### Loading State
- [ ] Click button to test
- [ ] Text changes to "Saving..."
- [ ] Spinner icon appears (rotating)
- [ ] Button stays amber
- [ ] Button is disabled (cursor: not-allowed)
- [ ] Can't click again

#### Success State
- [ ] After 1 second, background turns green
- [ ] Text changes to "Saved!"
- [ ] Checkmark icon appears
- [ ] Smooth color transition

#### Reset
- [ ] After 3 more seconds, button resets
- [ ] Background returns to amber
- [ ] Text returns to "Save Analysis"
- [ ] Icons removed
- [ ] Can click again

#### Console Output
- [ ] Open DevTools console
- [ ] Fill in some form fields
- [ ] Click Save
- [ ] Console shows "Saving video notes:" with object
- [ ] Console shows "Saving metric notes:" with object
- [ ] Objects contain form values

## Animations

### Page Load Animation
- [ ] Refresh page to test
- [ ] Sections fade in sequentially
- [ ] Each section slides up slightly
- [ ] Staggered timing (not all at once)
- [ ] Smooth animation (700ms)
- [ ] Order: Header → Thumbnail → Caption → Meta → Metrics → Editor

### Hover Animations
- [ ] Metric cards scale on hover
- [ ] Border color changes
- [ ] Links change color
- [ ] Smooth transitions (300ms)

### Focus Animations
- [ ] Tab through form fields
- [ ] Each field shows amber focus border
- [ ] Focus ring on toggle switch
- [ ] Smooth border color transition

## Responsiveness Testing

### Desktop (1440px)
- [ ] Two columns side-by-side
- [ ] Right column sticky
- [ ] Plenty of whitespace
- [ ] Readable font sizes

### Laptop (1024px)
- [ ] Two columns still side-by-side
- [ ] Columns more narrow
- [ ] Still readable

### Tablet (768px)
- [ ] Columns start to stack
- [ ] Right column not sticky
- [ ] Metric grid still 2 columns
- [ ] Good spacing

### Mobile (375px)
- [ ] Single column layout
- [ ] Metric grid becomes 1 column
- [ ] All text readable
- [ ] Touch targets large enough
- [ ] Horizontal scroll if needed

## Accessibility Testing

### Keyboard Navigation
- [ ] Tab key moves through all interactive elements
- [ ] Shift+Tab moves backwards
- [ ] Enter activates buttons
- [ ] Space toggles switch
- [ ] Arrow keys work on sliders (if supported)
- [ ] Focus is visible on all elements
- [ ] Tab order is logical (top to bottom)

### Screen Reader (Optional)
- [ ] All form fields have labels
- [ ] Labels are associated with inputs
- [ ] Button has descriptive text
- [ ] Headings create proper hierarchy

### Color Contrast
- [ ] White text on black: high contrast
- [ ] Amber text on black: readable
- [ ] Gray text on black: readable
- [ ] All text meets WCAG AA standards

## Browser Testing

### Chrome
- [ ] All features work
- [ ] Animations smooth
- [ ] Fonts load correctly

### Firefox
- [ ] All features work
- [ ] Sliders work correctly
- [ ] Toggle works correctly

### Safari
- [ ] All features work
- [ ] Fonts load correctly
- [ ] Animations smooth

### Edge
- [ ] All features work
- [ ] Everything displays correctly

### Mobile Safari (iOS)
- [ ] Page loads
- [ ] Touch interactions work
- [ ] Forms are usable

## Performance Testing

### Load Time
- [ ] Page loads within 2 seconds
- [ ] No layout shift
- [ ] Fonts load smoothly

### Interaction Performance
- [ ] Slider dragging is smooth
- [ ] Toggle switching is instant
- [ ] Save button feedback is immediate
- [ ] No lag when typing

### Scroll Performance
- [ ] Smooth scrolling in right column
- [ ] Sticky positioning works without lag
- [ ] No jank or stutter

## Edge Cases

### Empty States
- [ ] If caption is short (<200 chars), no "Show more" button
- [ ] If metric is null, shows "—"

### Long Content
- [ ] Very long caption collapses correctly
- [ ] Scrollbar appears in right column when needed
- [ ] No content overflow

### Form Validation (Future)
- [ ] Currently accepts all input
- [ ] No validation errors (MVP)

## Integration Readiness

### Type Safety
- [ ] No TypeScript errors in console
- [ ] All types properly imported
- [ ] Props correctly typed

### Console Errors
- [ ] No errors in console (except expected)
- [ ] No warnings (except peer dependencies)
- [ ] No 404s in Network tab

### Data Structure
- [ ] Console logged data matches database schema
- [ ] All required fields present
- [ ] Proper types (string, number, boolean)

## Documentation Verification

- [ ] README.md exists in component directory
- [ ] VIDEO_DETAIL_PAGE_GUIDE.md comprehensive
- [ ] QUICK_START.md helpful for setup
- [ ] DESIGN_SPEC.md detailed
- [ ] This TESTING_CHECKLIST.md complete

## Final Checks

- [ ] All above checks passed
- [ ] No blocking issues found
- [ ] Ready for Supabase integration
- [ ] Ready for user testing
- [ ] Production-ready code

---

## Issue Reporting Template

If you find issues, report them like this:

**Issue**: [Brief description]
**Location**: [Which section/component]
**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected**: [What should happen]
**Actual**: [What actually happens]
**Browser**: [Chrome/Firefox/Safari/etc]
**Screen Size**: [Desktop/Tablet/Mobile]
**Console Errors**: [Any errors in DevTools console]

---

**Tester**: _______________
**Date**: _______________
**Build**: Next.js 16.1.6
**Status**: [ ] PASS  [ ] FAIL (see issues)
