import { useParams, Link, Navigate } from "react-router-dom";
import { useVideos } from "@/hooks/useVideos";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { Loader } from "@/components/common/Loader";
import { ErrorMessage } from "@/components/common/ErrorMessage";
import styles from "./Watch.module.css";

export function Watch() {
  const { videoId } = useParams<{ videoId: string }>();
  const { videos, status, error } = useVideos();

  if (status === "loading") return <Loader message="Video yükleniyor…" />;

  if (status === "error" && error) {
    return (
      <main className={styles.main}>
        <ErrorMessage error={error} />
      </main>
    );
  }

  const video = videos.find((v) => v.videoId === videoId);

  // İzin listesinde olmayan video ID'si → ana sayfaya yönlendir
  if (status === "success" && !video) {
    return <Navigate to="/" replace />;
  }

  if (!video) return null;

  return (
    <main className={styles.main}>
      <Link to="/" className={styles.back}>
        ← Tüm Videolar
      </Link>
      <VideoPlayer video={video} />
    </main>
  );
}
