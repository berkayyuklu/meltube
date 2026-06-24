import { Link } from "react-router-dom";
import { ALLOWED_CHANNEL_IDS } from "@/config/channels";
import type { Video } from "@/types";
import styles from "./VideoPlayer.module.css";

interface Props {
  video: Video;
}

export function VideoPlayer({ video }: Props) {
  // Güvenlik: yalnızca izinli kanalların videolarını oynat
  if (!ALLOWED_CHANNEL_IDS.has(video.channelId)) {
    return (
      <div className={styles.blocked}>
        <p>Bu video izin verilen kanallar listesinde değil.</p>
        <Link to="/" className={styles.backLink}>← Ana sayfaya dön</Link>
      </div>
    );
  }

  // Tüm YouTube dikkat dağıtıcı parametreleri kapatıldı:
  // rel=0           → İlgili videolar yok
  // modestbranding=1 → YouTube logosu küçültüldü
  // iv_load_policy=3 → Ek açıklamalar yok
  // disablekb=0     → Klavye kontrolü açık
  // fs=1            → Tam ekran izni
  // autoplay=0      → Otomatik oynatma yok
  const embedUrl = [
    `https://www.youtube-nocookie.com/embed/${video.videoId}`,
    "?rel=0",
    "&modestbranding=1",
    "&iv_load_policy=3",
    "&fs=1",
    "&autoplay=0",
    "&origin=" + encodeURIComponent(window.location.origin),
  ].join("");

  return (
    <div className={styles.wrapper}>
      <div className={styles.playerBox}>
        <iframe
          className={styles.iframe}
          src={embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-presentation allow-fullscreen"
        />
      </div>
      <div className={styles.info}>
        <h1 className={styles.title}>{video.title}</h1>
        <div className={styles.channelRow}>
          <span className={styles.channelBadge}>{video.channelName}</span>
        </div>
      </div>
    </div>
  );
}
