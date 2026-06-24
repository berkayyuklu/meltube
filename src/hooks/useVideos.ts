// ─── Video Veri Hook'u ────────────────────────────────────────────────────────
import { useState, useEffect, useCallback } from "react";
import type { VideosState } from "@/types";
import { fetchAllAllowedVideos, parseApiError } from "@/services/youtube";

export function useVideos(): VideosState & { refetch: () => void } {
  const [state, setState] = useState<VideosState>({
    videos: [],
    status: "idle",
    error: null,
  });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, status: "loading", error: null }));
    try {
      const videos = await fetchAllAllowedVideos();
      setState({ videos, status: "success", error: null });
    } catch (err) {
      setState({ videos: [], status: "error", error: parseApiError(err) });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refetch: load };
}
