import { Link } from "react-router-dom";
import type { Video } from "@/types";
import { formatRelativeDate } from "@/utils/date";
import styles from "./VideoCard.module.css";

interface Props {
  video: Video;
}

export function VideoCard({ video }: Props) {
  return (
    <Link to={`/watch/${video.videoId}`} className={styles.card}>
      <div className={styles.thumb}>
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.meta}>
        <h3 className={styles.title}>{video.title}</h3>
        <span className={styles.channel}>{video.channelName}</span>
        <span className={styles.date}>{formatRelativeDate(video.publishedAt)}</span>
      </div>
    </Link>
  );
}
