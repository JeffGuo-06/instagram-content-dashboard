-- Instagram Video Dashboard Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- TABLES
-- ========================================

-- Instagram accounts
CREATE TABLE IF NOT EXISTS ig_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ig_user_id TEXT UNIQUE NOT NULL,
  username TEXT NOT NULL,
  profile_pic_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Instagram media (videos, reels, etc.)
CREATE TABLE IF NOT EXISTS ig_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ig_media_id TEXT UNIQUE NOT NULL,
  ig_user_id TEXT NOT NULL,
  media_type TEXT NOT NULL, -- REEL, VIDEO, IMAGE, CAROUSEL
  permalink TEXT NOT NULL,
  caption TEXT,
  posted_at TIMESTAMPTZ NOT NULL,
  thumbnail_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Metric snapshots (time-series data)
CREATE TABLE IF NOT EXISTS ig_metric_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ig_media_id TEXT NOT NULL REFERENCES ig_media(ig_media_id) ON DELETE CASCADE,
  pulled_at TIMESTAMPTZ DEFAULT NOW(),

  -- Raw metrics
  plays BIGINT,
  reach BIGINT,
  impressions BIGINT,
  likes BIGINT,
  comments BIGINT,
  saves BIGINT,
  shares BIGINT,

  -- Computed rates (stored for convenience)
  like_rate DOUBLE PRECISION,
  comment_rate DOUBLE PRECISION,
  save_rate DOUBLE PRECISION,
  share_rate DOUBLE PRECISION,
  engagement_rate DOUBLE PRECISION
);

-- Video notes (structured analysis)
CREATE TABLE IF NOT EXISTS video_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ig_media_id TEXT UNIQUE NOT NULL REFERENCES ig_media(ig_media_id) ON DELETE CASCADE,

  -- Hook analysis
  hook_type TEXT, -- question, bold_claim, pattern_interrupt, story, statistic, etc.
  hook_clarity INT CHECK (hook_clarity BETWEEN 1 AND 5),
  time_to_context_s INT, -- seconds until viewer knows what video is about

  -- Pacing & structure
  pacing_rating INT CHECK (pacing_rating BETWEEN 1 AND 5),
  scene_changes_first3s INT, -- number of cuts in first 3 seconds
  subtitles BOOLEAN,

  -- Call to action
  cta_type TEXT, -- none, follow, comment, share, save, link

  -- Content analysis
  share_angle TEXT, -- why would someone share this?
  topic_tag TEXT, -- main topic category
  novelty_score INT CHECK (novelty_score BETWEEN 1 AND 5), -- how novel/unique is the content

  -- Freeform
  freeform_notes TEXT,

  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Per-metric notes (notes tied to specific stats)
CREATE TABLE IF NOT EXISTS metric_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ig_media_id TEXT NOT NULL REFERENCES ig_media(ig_media_id) ON DELETE CASCADE,
  metric_name TEXT NOT NULL, -- plays, reach, likes, saves, shares, comments, engagement_rate, etc.
  note TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(ig_media_id, metric_name)
);

-- Tags for categorization
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  type TEXT -- hook_type, topic, edit_style, etc.
);

-- Media-tag junction table
CREATE TABLE IF NOT EXISTS media_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ig_media_id TEXT NOT NULL REFERENCES ig_media(ig_media_id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,

  UNIQUE(ig_media_id, tag_id)
);

-- ========================================
-- INDEXES
-- ========================================

CREATE INDEX IF NOT EXISTS idx_ig_media_user ON ig_media(ig_user_id);
CREATE INDEX IF NOT EXISTS idx_ig_media_posted ON ig_media(posted_at DESC);
CREATE INDEX IF NOT EXISTS idx_metric_snapshots_media ON ig_metric_snapshots(ig_media_id);
CREATE INDEX IF NOT EXISTS idx_metric_snapshots_pulled ON ig_metric_snapshots(pulled_at DESC);
CREATE INDEX IF NOT EXISTS idx_video_notes_media ON video_notes(ig_media_id);
CREATE INDEX IF NOT EXISTS idx_metric_notes_media ON metric_notes(ig_media_id);
CREATE INDEX IF NOT EXISTS idx_media_tags_media ON media_tags(ig_media_id);
CREATE INDEX IF NOT EXISTS idx_media_tags_tag ON media_tags(tag_id);

-- ========================================
-- VIEWS
-- ========================================

-- View: Latest metrics for each media item
CREATE OR REPLACE VIEW v_media_latest_metrics AS
SELECT
  m.ig_media_id,
  m.ig_user_id,
  m.media_type,
  m.permalink,
  m.caption,
  m.posted_at,
  m.thumbnail_url,
  ms.plays,
  ms.reach,
  ms.impressions,
  ms.likes,
  ms.comments,
  ms.saves,
  ms.shares,
  ms.like_rate,
  ms.comment_rate,
  ms.save_rate,
  ms.share_rate,
  ms.engagement_rate,
  ms.pulled_at,
  (vn.id IS NOT NULL) AS has_notes
FROM ig_media m
LEFT JOIN LATERAL (
  SELECT *
  FROM ig_metric_snapshots
  WHERE ig_media_id = m.ig_media_id
  ORDER BY pulled_at DESC
  LIMIT 1
) ms ON true
LEFT JOIN video_notes vn ON vn.ig_media_id = m.ig_media_id;

-- ========================================
-- SEED DATA (for testing)
-- ========================================

-- Sample tags
INSERT INTO tags (name, type) VALUES
  ('question', 'hook_type'),
  ('bold_claim', 'hook_type'),
  ('pattern_interrupt', 'hook_type'),
  ('story', 'hook_type'),
  ('statistic', 'hook_type'),
  ('tutorial', 'topic'),
  ('lifestyle', 'topic'),
  ('comedy', 'topic'),
  ('motivation', 'topic'),
  ('behind_the_scenes', 'topic'),
  ('fast_cuts', 'edit_style'),
  ('talking_head', 'edit_style'),
  ('b_roll_heavy', 'edit_style'),
  ('text_overlay', 'edit_style')
ON CONFLICT (name) DO NOTHING;

-- ========================================
-- ROW LEVEL SECURITY (optional - enable if needed)
-- ========================================

-- ALTER TABLE ig_accounts ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE ig_media ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE ig_metric_snapshots ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE video_notes ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE metric_notes ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE media_tags ENABLE ROW LEVEL SECURITY;
