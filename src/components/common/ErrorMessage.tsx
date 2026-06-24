import type { ApiError } from "@/types";
import styles from "./ErrorMessage.module.css";

interface Props {
  error: ApiError;
  onRetry?: () => void;
}

export function ErrorMessage({ error, onRetry }: Props) {
  return (
    <div className={styles.wrapper} role="alert">
      <div className={styles.icon}>⚠</div>
      <p className={styles.message}>{error.message}</p>
      {error.code === 0 && (
        <p className={styles.hint}>
          <code>.env</code> dosyasına{" "}
          <strong>VITE_YOUTUBE_API_KEY</strong> değerini ekleyin ve uygulamayı
          yeniden başlatın.
        </p>
      )}
      {onRetry && (
        <button className={styles.retryBtn} onClick={onRetry}>
          Tekrar Dene
        </button>
      )}
    </div>
  );
}
