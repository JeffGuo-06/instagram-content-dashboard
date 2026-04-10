
# Instagram Video Dashboard + Notetaker (MVP Plan)

Goal: build a private dashboard that (1) stores a dataset of all your IG videos, (2) tracks key performance metrics over time, and (3) lets you take structured notes about *why* a video performed the way it did — to later power LLM feedback.

---

## 1) Product Requirements

### 1.1 Core user stories (MVP)
- As Jeff, I can connect my Instagram professional account and import my videos.
- As Jeff, I can see a sortable table of all videos with key metrics + computed rates.
- As Jeff, I can click a video and:
  - view metrics + trends
  - write structured notes (hook, pacing, CTA, etc.)
  - store freeform comments
- As Jeff, I can filter/search by tags (hook type, topic, edit style, etc.)
- As Jeff, I can export my dataset (CSV/JSON) for later modeling.

### 1.2 Metrics you want to track (MVP)
Store both raw counts and computed rates.

**Raw counts (per media, per pull):**
- plays/views (format-dependent)
- reach
- impressions
- likes
- comments
- saves
- shares (if available)
- timestamp (posted)

**Computed rates (derived):**
- like_rate = likes / plays
- comment_rate = comments / plays
- save_rate = saves / plays
- share_rate = shares / plays
- engagement_rate = (likes+comments+saves+shares) / plays

> If “plays” isn’t available for some media types, use `reach` or `impressions` as the denominator consistently per media type.

---

## 2) Architecture

### 2.1 Tech stack (recommended)
- Frontend: Next.js (React) + Tailwind
- Backend: Next.js Route Handlers (or small Node API)
- DB: Supabase Postgres
- Auth: Supabase Auth (Google login) OR just password-protected single-user

### 2.2 Data flow
1. Connect IG → store token server-side (encrypted).
2. On demand or on schedule:
   - fetch media list
   - fetch insights/metrics
   - store snapshots
3. UI reads from DB:
   - latest snapshot shown in tables
   - historical snapshots used for trends

---

## 3) Database Schema (Supabase)

### 3.1 Tables

#### `ig_accounts`
- `id` uuid pk
- `ig_user_id` text unique
- `username` text
- `profile_pic_url` text null
- `created_at` timestamptz default now()

#### `ig_media`
- `id` uuid pk
- `ig_media_id` text unique
- `ig_user_id` text (fk-ish to ig_accounts.ig_user_id)
- `media_type` text  (REEL/VIDEO/IMAGE/CAROUSEL/etc.)
- `permalink` text
- `caption` text null
- `posted_at` timestamptz
- `thumbnail_url` text null
- `created_at` timestamptz default now()

#### `ig_metric_snapshots`
Stores time-series data so you can chart.
- `id` uuid pk
- `ig_media_id` text (fk-ish to ig_media.ig_media_id)
- `pulled_at` timestamptz default now()

Raw metrics:
- `plays` bigint null
- `reach` bigint null
- `impressions` bigint null
- `likes` bigint null
- `comments` bigint null
- `saves` bigint null
- `shares` bigint null

Computed (optional to store; can compute in SQL/view):
- `like_rate` double precision null
- `comment_rate` double precision null
- `save_rate` double precision null
- `share_rate` double precision null
- `engagement_rate` double precision null

#### `video_notes`
Structured note-taking for “why it performed”.
- `id` uuid pk
- `ig_media_id` text unique
- `hook_type` text null
- `hook_clarity` int null (1-5)
- `time_to_context_s` int null
- `pacing_rating` int null (1-5)
- `scene_changes_first3s` int null
- `subtitles` boolean null
- `cta_type` text null
- `share_angle` text null
- `topic_tag` text null
- `novelty_score` int null (1-5)
- `freeform_notes` text null
- `updated_at` timestamptz default now()

#### `tags` + `media_tags` (optional but nice)
- `tags(id, name, type)`
- `media_tags(id, ig_media_id, tag_id)`

### 3.2 Views (recommended)
- `v_media_latest_metrics`: join each video to its latest snapshot for fast table display.

---

## 4) API Design (internal routes)

### 4.1 Auth + setup
- `POST /api/ig/connect`  
  Begins OAuth flow (Meta login).

- `GET /api/ig/callback`  
  Exchanges code → access token, stores encrypted.

### 4.2 Data ingestion
- `POST /api/ig/sync/media`  
  Fetch latest media list → upsert into `ig_media`.

- `POST /api/ig/sync/metrics`  
  For each media, fetch insights → insert snapshot row.

> MVP: run these manually via a “Sync” button in the dashboard.

### 4.3 Notes
- `GET /api/media/:ig_media_id`
- `PUT /api/media/:ig_media_id/notes`
- `GET /api/export` (CSV/JSON)

---

## 5) UI Plan

### 5.0 Structured Notes - User Flow

**Home Page (Video List)**
- All videos displayed in a row-based layout (one video per row)
- Default sort: by recency (newest first)
- Filter/sort options: recency, view count, engagement metrics, etc.
- Each row shows thumbnail, key stats, and note status

**Video Detail Page**
- Clicking a video opens its detail view
- Stats displayed: skip rate, views, comments, saves, shares, etc.
- **Per-stat notes**: Under each statistic, users can attach a note specific to that metric
  - Example: A note on skip rate explaining why it's high ("weak hook, no pattern interrupt")
  - Example: A note on comments analyzing sentiment or themes
- **General video note**: A separate freeform note for overall observations about the video as a whole (not tied to any specific stat)

This structure allows granular analysis while keeping high-level takeaways separate.

---

### 5.1 Pages
#### `/dashboard`
- KPI summary row (optional)
- Table of videos:
  - thumbnail
  - posted_at
  - plays/reach
  - like_rate, share_rate, comment_rate
  - note completeness indicator
  - search + filters

#### `/video/[ig_media_id]`
Left: video info
- embed link + thumbnail
- caption + posted date
- latest metrics + trend sparkline (later)

Right: note editor
- dropdowns + sliders + number inputs
- freeform notes
- “Save” button

#### `/settings`
- connect/disconnect IG
- manual “Sync media” / “Sync metrics”
- export dataset

---

## 6) Implementation Steps (Claude Code friendly)

### Phase 0 — Repo + Supabase
- Initialize Next.js + Tailwind
- Create Supabase project
- Add env vars + supabase client
- Create tables with SQL

### Phase 1 — Notes-first MVP (no IG integration yet)
- Hardcode/import a few videos manually
- Build `/dashboard` table from DB
- Build `/video/[id]` detail + notes editor
- Implement tags + filters
- Export endpoint

✅ This gets you a usable “dataset + notetaker” immediately.

### Phase 2 — IG Integration
- Implement OAuth + token storage
- Implement “sync media”
- Implement “sync metrics”
- Show “last synced” status

### Phase 3 — Quality upgrades
- rate limit handling + batching
- background scheduled sync (cron)
- charts (views over time, rates)
- “note completeness” scoring
- templates for common note patterns

---

## 7) Acceptance Criteria (MVP)
- [ ] Dashboard shows a list of all imported videos with latest metrics.
- [ ] Each video has a detail page with editable structured notes + freeform notes.
- [ ] Notes persist correctly and show last updated time.
- [ ] Rates compute correctly and sort/filter works.
- [ ] Export produces a dataset with metrics + notes.

---

## 8) Future (LLM layer later)
- Generate transcript + outline per video
- Create embeddings of notes+transcripts
- “New draft” page: paste transcript → retrieve similar videos → feedback

(Out of scope for MVP)

---
