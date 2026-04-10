# Video Detail Page - Design Specification

## Visual Hierarchy

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Back to Dashboard                                                │
│  Video Analysis (Playfair Display, 5xl, bold)                       │
├─────────────────────────────┬───────────────────────────────────────┤
│                             │                                       │
│  LEFT COLUMN                │  RIGHT COLUMN (Sticky)                │
│  Video Information          │  Notes Editor                         │
│                             │                                       │
│  ┌───────────────────────┐  │  ┌─────────────────────────────────┐ │
│  │                       │  │  │ Hook Analysis                   │ │
│  │   Video Thumbnail     │  │  │ • Hook Type ▼                   │ │
│  │   (9:16 ratio)        │  │  │ • Hook Clarity ═══●═══          │ │
│  │   Gradient bg         │  │  │ • Time to Context [__]          │ │
│  │   Play icon           │  │  ├─────────────────────────────────┤ │
│  │                       │  │  │ Pacing & Structure              │ │
│  └───────────────────────┘  │  │ • Pacing Rating ═══●═══         │ │
│                             │  │ • Scene Changes [__]            │ │
│  ┌───────────────────────┐  │  │ • Subtitles (●──)               │ │
│  │ Caption               │  │  ├─────────────────────────────────┤ │
│  │ Long text here...     │  │  │ Call to Action                  │ │
│  │ [Show more]           │  │  │ • CTA Type ▼                    │ │
│  └───────────────────────┘  │  ├─────────────────────────────────┤ │
│                             │  │ Content Analysis                │ │
│  [VIDEO] Jan 15, 2026       │  │ • Share Angle [_____________]   │ │
│                             │  │ • Topic Tag [_____________]     │ │
│  Performance Metrics        │  │ • Novelty Score ═══●═══         │ │
│                             │  ├─────────────────────────────────┤ │
│  ┌─────────┐ ┌─────────┐   │  │ General Notes                   │ │
│  │ Plays   │ │ Reach   │   │  │ ┌─────────────────────────────┐ │ │
│  │ 15.4K   │ │ 12.4K   │   │  │ │ Freeform textarea           │ │ │
│  │[note__] │ │[note__] │   │  │ │ ...                         │ │ │
│  └─────────┘ └─────────┘   │  │ └─────────────────────────────┘ │ │
│                             │  └─────────────────────────────────┘ │
│  ┌─────────┐ ┌─────────┐   │  ┌─────────────────────────────────┐ │
│  │ Impres. │ │ Likes   │   │  │ [  Save Analysis  ] (Amber)     │ │
│  │ 18.9K   │ │890 7.2% │   │  └─────────────────────────────────┘ │
│  │[note__] │ │[note__] │   │                                       │
│  └─────────┘ └─────────┘   │                                       │
│  ... (4 more metric cards)  │                                       │
└─────────────────────────────┴───────────────────────────────────────┘
```

## Color System

### Primary Palette
```
┌─────────────────────────────────────────────────────────┐
│ Background      #0a0a0a  ████████████████████████████   │
│ Foreground      #f3f4f6  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░   │
│ Accent          #d4a574  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │
│ Accent Hover    #e4b584  ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒   │
└─────────────────────────────────────────────────────────┘
```

### Semantic Colors
```
Card Background:    gradient(#1f2937 → #111827)
Border Default:     #374151 (gray-700)
Border Hover:       #4b5563 (gray-600)
Border Focus:       #d4a574 (amber)
Text Primary:       #f3f4f6 (gray-100)
Text Secondary:     #9ca3af (gray-400)
Text Muted:         #6b7280 (gray-500)
Success:            #16a34a (green-600)
```

### Gradients
```css
/* Card gradient */
background: linear-gradient(
  to bottom right,
  #1f2937,  /* gray-900 */
  #111827   /* gray-800 */
);

/* Button gradient (hover) */
background: linear-gradient(
  to right,
  #d4a574,
  #e4b584
);

/* Slider track gradient */
background: linear-gradient(
  to right,
  #d4a574 0%,
  #d4a574 [percentage]%,
  #374151 [percentage]%,
  #374151 100%
);
```

## Typography Scale

### Font Families
```
Headings:  Playfair Display (serif)
Body/UI:   DM Sans (sans-serif)
```

### Size Scale
```
Hero (h1):          text-5xl (48px)   font-bold    Playfair
Section (h2):       text-2xl (24px)   font-semibold Playfair
Subsection (h3):    text-xl (20px)    font-semibold Playfair
Metric Value:       text-2xl (24px)   font-semibold Playfair
Body Large:         text-lg (18px)    font-normal   DM Sans
Body:               text-base (16px)  font-normal   DM Sans
Body Small:         text-sm (14px)    font-normal   DM Sans
Label:              text-sm (14px)    font-normal   DM Sans
Caption:            text-xs (12px)    font-normal   DM Sans
```

### Font Weights
```
Light:      300
Regular:    400
Medium:     500
Semibold:   600
Bold:       700
Black:      900 (Playfair only)
```

## Spacing System

### Container Spacing
```
Max Width:          1800px
Page Padding:       px-6 (24px)
Page Padding Y:     py-12 (48px)
```

### Section Spacing
```
Between Sections:   space-y-6 (24px)
Between Cards:      gap-4 (16px)
Between Fields:     space-y-4 (16px)
```

### Component Spacing
```
Card Padding:       p-6 (24px)
Card Padding SM:    p-4 (16px)
Input Padding X:    px-4 (16px)
Input Padding Y:    py-2.5 (10px)
Button Padding:     py-4 px-6 (16px 24px)
```

## Component Specifications

### MetricCard
```
Dimensions:         Auto width (grid 2-col)
Padding:            16px
Border Radius:      8px (rounded-lg)
Border:             1px solid #374151
Background:         #1f2937/50 (50% opacity)
Hover:              scale(1.02), border: #4b5563

Content:
  Label:            14px DM Sans, #9ca3af
  Value:            24px Playfair Semibold, #f3f4f6
  Rate (optional):  12px DM Sans, #d4a574
  Note Input:       12px DM Sans, #6b7280
```

### Slider
```
Track Height:       8px (h-2)
Track Color:        Gradient (amber → gray)
Track Border:       None
Track Radius:       8px (rounded-lg)

Thumb:
  Size:             20px × 20px
  Color:            #d4a574
  Border:           None
  Shadow:           0 0 0 4px rgba(212,165,116,0.2)
  Hover Shadow:     0 0 0 6px rgba(212,165,116,0.3)

Numbers:
  Size:             12px
  Active Color:     #d4a574
  Inactive Color:   #6b7280
  Spacing:          justify-between
```

### Toggle
```
Container:
  Width:            44px (w-11)
  Height:           24px (h-6)
  Border Radius:    Full (rounded-full)
  Active Color:     #d4a574
  Inactive Color:   #374151
  Focus Ring:       2px #d4a574, 2px offset

Thumb:
  Size:             16px × 16px (h-4 w-4)
  Color:            #ffffff
  Border Radius:    Full
  Translation:      4px → 24px (translate-x-1 → translate-x-6)
```

### Input Fields
```
Background:         #1f2937
Border:             1px solid #374151
Border Radius:      8px (rounded-lg)
Padding:            10px 16px (py-2.5 px-4)
Font:               16px DM Sans
Color:              #f3f4f6
Placeholder:        #6b7280
Focus Border:       #d4a574
Transition:         200ms border-color
```

### Dropdown (Select)
```
Same as Input Fields, plus:
Dropdown Icon:      Browser default (styled)
Options:
  Background:       #1f2937
  Hover:            #374151
  Padding:          8px 16px
```

### Textarea
```
Same as Input Fields, plus:
Rows:               6
Resize:             none (resize-none)
Min Height:         144px
```

### Button (Primary)
```
Background:         #d4a574
Hover Background:   #e4b584
Color:              #0a0a0a
Font:               18px DM Sans Semibold
Padding:            16px 24px
Border Radius:      8px (rounded-lg)
Transition:         all 300ms
Hover Shadow:       0 4px 20px rgba(212,165,116,0.2)

States:
  Loading:          Opacity 50%, spinner animation
  Success:          Background: #16a34a, icon + text
  Disabled:         Opacity 50%, cursor: not-allowed
```

## Animation Specifications

### Page Load (Stagger)
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

Element     Delay
Header      0ms
Thumbnail   100ms
Caption     200ms
Meta        300ms
Metrics     400ms
Editor      500ms

Duration:   700ms
Easing:     ease-out
```

### Hover Transitions
```css
Metric Cards:
  transform: scale(1.02)
  border-color: #4b5563
  duration: 300ms
  easing: ease

Links:
  color: #d4a574 → #e4b584
  duration: 200ms
  easing: ease
```

### Focus Transitions
```css
Inputs:
  border-color: #374151 → #d4a574
  duration: 200ms
  easing: ease

Buttons:
  ring: 2px #d4a574
  ring-offset: 2px #0a0a0a
  duration: 200ms
```

### Save Button States
```css
Default → Loading:
  background: #d4a574
  content: "Save Analysis"
  duration: 300ms

Loading → Success:
  background: #d4a574 → #16a34a
  content: "Saving..." → "Saved!"
  duration: 300ms

Success → Default:
  delay: 3000ms
  duration: 300ms
```

## Responsive Breakpoints

### Desktop (1024px+)
```
Layout:         2 columns (1:1 ratio)
Max Width:      1800px
Right Column:   Sticky (top: 24px)
Metric Grid:    2 columns
Scrollbar:      Custom amber
```

### Tablet (768px - 1023px)
```
Layout:         2 columns (stacking)
Right Column:   Not sticky
Metric Grid:    2 columns
Padding:        Reduced (px-4)
```

### Mobile (< 768px)
```
Layout:         1 column
Right Column:   Not sticky
Metric Grid:    1 column
Padding:        Minimal (px-3)
Font Sizes:     Slightly reduced
```

## Accessibility

### Focus Indicators
```
Color:          #d4a574 (amber)
Width:          2px
Offset:         2px
Style:          Solid ring
```

### Contrast Ratios
```
White on Black:       21:1 (AAA)
Amber on Black:       4.8:1 (AA)
Gray-400 on Black:    7.4:1 (AAA)
Gray-600 on Black:    4.6:1 (AA)
```

### Keyboard Navigation
```
Tab Order:      Logical (top to bottom)
Focus Visible:  All interactive elements
Enter/Space:    Activates buttons/toggles
Arrow Keys:     Navigate sliders
Escape:         Close modals (future)
```

## Layout Grid

### Desktop Grid
```
Container:      max-w-[1800px]
Columns:        2
Gap:            32px (gap-8)
Left Column:    minmax(400px, 1fr)
Right Column:   minmax(400px, 1fr)
```

### Metric Grid
```
Columns:        2 (1 on mobile)
Gap:            16px (gap-4)
Card Min:       180px
Card Max:       Auto
```

## Performance Optimizations

### CSS
- Use CSS transforms (GPU accelerated)
- Avoid layout thrashing
- Use will-change sparingly
- Minimize repaints

### JavaScript
- Debounce input handlers (future)
- Lazy load images (future)
- Use React.memo for static components (future)

### Assets
- No external images in MVP
- Icons use inline SVG
- Fonts loaded via Google Fonts (with display: swap)

---

**Design System Version**: 1.0
**Last Updated**: January 29, 2026
**Figma/Sketch**: N/A (Code-first design)
