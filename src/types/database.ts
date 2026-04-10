export interface Database {
  public: {
    Tables: {
      ig_accounts: {
        Row: {
          id: string
          ig_user_id: string
          username: string
          profile_pic_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          ig_user_id: string
          username: string
          profile_pic_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          ig_user_id?: string
          username?: string
          profile_pic_url?: string | null
          created_at?: string
        }
      }
      ig_media: {
        Row: {
          id: string
          ig_media_id: string
          ig_user_id: string
          media_type: string
          permalink: string
          caption: string | null
          posted_at: string
          thumbnail_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          ig_media_id: string
          ig_user_id: string
          media_type: string
          permalink: string
          caption?: string | null
          posted_at: string
          thumbnail_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          ig_media_id?: string
          ig_user_id?: string
          media_type?: string
          permalink?: string
          caption?: string | null
          posted_at?: string
          thumbnail_url?: string | null
          created_at?: string
        }
      }
      ig_metric_snapshots: {
        Row: {
          id: string
          ig_media_id: string
          pulled_at: string
          plays: number | null
          reach: number | null
          impressions: number | null
          likes: number | null
          comments: number | null
          saves: number | null
          shares: number | null
          like_rate: number | null
          comment_rate: number | null
          save_rate: number | null
          share_rate: number | null
          engagement_rate: number | null
        }
        Insert: {
          id?: string
          ig_media_id: string
          pulled_at?: string
          plays?: number | null
          reach?: number | null
          impressions?: number | null
          likes?: number | null
          comments?: number | null
          saves?: number | null
          shares?: number | null
          like_rate?: number | null
          comment_rate?: number | null
          save_rate?: number | null
          share_rate?: number | null
          engagement_rate?: number | null
        }
        Update: {
          id?: string
          ig_media_id?: string
          pulled_at?: string
          plays?: number | null
          reach?: number | null
          impressions?: number | null
          likes?: number | null
          comments?: number | null
          saves?: number | null
          shares?: number | null
          like_rate?: number | null
          comment_rate?: number | null
          save_rate?: number | null
          share_rate?: number | null
          engagement_rate?: number | null
        }
      }
      video_notes: {
        Row: {
          id: string
          ig_media_id: string
          hook_type: string | null
          hook_clarity: number | null
          time_to_context_s: number | null
          pacing_rating: number | null
          scene_changes_first3s: number | null
          subtitles: boolean | null
          cta_type: string | null
          share_angle: string | null
          topic_tag: string | null
          novelty_score: number | null
          freeform_notes: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          ig_media_id: string
          hook_type?: string | null
          hook_clarity?: number | null
          time_to_context_s?: number | null
          pacing_rating?: number | null
          scene_changes_first3s?: number | null
          subtitles?: boolean | null
          cta_type?: string | null
          share_angle?: string | null
          topic_tag?: string | null
          novelty_score?: number | null
          freeform_notes?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          ig_media_id?: string
          hook_type?: string | null
          hook_clarity?: number | null
          time_to_context_s?: number | null
          pacing_rating?: number | null
          scene_changes_first3s?: number | null
          subtitles?: boolean | null
          cta_type?: string | null
          share_angle?: string | null
          topic_tag?: string | null
          novelty_score?: number | null
          freeform_notes?: string | null
          updated_at?: string
        }
      }
      metric_notes: {
        Row: {
          id: string
          ig_media_id: string
          metric_name: string
          note: string
          updated_at: string
        }
        Insert: {
          id?: string
          ig_media_id: string
          metric_name: string
          note: string
          updated_at?: string
        }
        Update: {
          id?: string
          ig_media_id?: string
          metric_name?: string
          note?: string
          updated_at?: string
        }
      }
      tags: {
        Row: {
          id: string
          name: string
          type: string | null
        }
        Insert: {
          id?: string
          name: string
          type?: string | null
        }
        Update: {
          id?: string
          name?: string
          type?: string | null
        }
      }
      media_tags: {
        Row: {
          id: string
          ig_media_id: string
          tag_id: string
        }
        Insert: {
          id?: string
          ig_media_id: string
          tag_id: string
        }
        Update: {
          id?: string
          ig_media_id?: string
          tag_id?: string
        }
      }
    }
    Views: {
      v_media_latest_metrics: {
        Row: {
          ig_media_id: string
          ig_user_id: string
          media_type: string
          permalink: string
          caption: string | null
          posted_at: string
          thumbnail_url: string | null
          plays: number | null
          reach: number | null
          impressions: number | null
          likes: number | null
          comments: number | null
          saves: number | null
          shares: number | null
          like_rate: number | null
          comment_rate: number | null
          save_rate: number | null
          share_rate: number | null
          engagement_rate: number | null
          pulled_at: string | null
          has_notes: boolean
        }
      }
    }
  }
}

// Helper types for easy access
export type IgAccount = Database['public']['Tables']['ig_accounts']['Row']
export type IgMedia = Database['public']['Tables']['ig_media']['Row']
export type IgMetricSnapshot = Database['public']['Tables']['ig_metric_snapshots']['Row']
export type VideoNotes = Database['public']['Tables']['video_notes']['Row']
export type MetricNote = Database['public']['Tables']['metric_notes']['Row']
export type Tag = Database['public']['Tables']['tags']['Row']
export type MediaTag = Database['public']['Tables']['media_tags']['Row']
export type MediaWithMetrics = Database['public']['Views']['v_media_latest_metrics']['Row']
