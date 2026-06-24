// ─── Temel Tip Tanımları ──────────────────────────────────────────────────────

export interface Video {
  videoId: string;
  title: string;
  channelId: string;
  channelName: string;
  publishedAt: string;      // ISO 8601
  thumbnailUrl: string;
  duration?: string;        // PT4M13S formatı (opsiyonel)
}

export interface ApiError {
  message: string;
  code?: number;
}

export type FetchStatus = "idle" | "loading" | "success" | "error";

export interface VideosState {
  videos: Video[];
  status: FetchStatus;
  error: ApiError | null;
}
