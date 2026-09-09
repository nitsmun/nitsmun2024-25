import styles from "./Loader.module.scss";

const Loader = ({ label = "Loading" }) => {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <div className={styles.emblem}>
        <span className={`${styles.ring} ${styles.ringOuter}`}></span>
        <span className={`${styles.ring} ${styles.ringInner}`}></span>

        <svg
          className={styles.globe}
          viewBox="0 0 64 64"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="32" cy="32" r="21" />
          <ellipse cx="32" cy="32" rx="8" ry="21" />
          <ellipse cx="32" cy="32" rx="16" ry="21" />
          <line x1="11" y1="32" x2="53" y2="32" />
          <line x1="15" y1="20" x2="49" y2="20" />
          <line x1="15" y1="44" x2="49" y2="44" />
        </svg>
      </div>

      <p className={styles.wordmark}>NITSMUN</p>

      <p className={styles.label}>
        {label}
        <span className={styles.dots} aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </p>
    </div>
  );
};

export default Loader;
