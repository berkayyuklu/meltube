import styles from "./Loader.module.css";

interface Props {
  message?: string;
}

export function Loader({ message = "Yükleniyor…" }: Props) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <p className={styles.text}>{message}</p>
    </div>
  );
}
