import { useVideos } from "@/hooks/useVideos";
import { VideoCard } from "@/components/video/VideoCard";
import { Loader } from "@/components/common/Loader";
import { ErrorMessage } from "@/components/common/ErrorMessage";
import { ALLOWED_CHANNELS } from "@/config/channels";
import styles from "./Home.module.css";

export function Home() {
  const { videos, status, error, refetch } = useVideos();

  return (
    <main className={styles.main}>
      <section className={styles.channelBar}>
        {ALLOWED_CHANNELS.map((ch) => (
          <span key={ch.channelId} className={styles.channelPill}>
            {ch.displayName}
          </span>
        ))}
      </section>

      {status === "loading" && (
        <Loader message="Kanallardan videolar yükleniyor…" />
      )}

      {status === "error" && error && (
        <ErrorMessage error={error} onRetry={refetch} />
      )}

      {status === "success" && (
        <>
          <p className={styles.count}>{videos.length} video</p>
          <div className={styles.grid}>
            {videos.map((video) => (
              <VideoCard key={video.videoId} video={video} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
