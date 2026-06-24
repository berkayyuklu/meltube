import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandIcon}>▶</span>
          <span className={styles.brandName}>EduStream</span>
        </Link>
        <p className={styles.tagline}>Dikkat dağıtıcısız eğitim</p>
      </div>
    </header>
  );
}
