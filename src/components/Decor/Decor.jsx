import styles from "./Decor.module.scss";

/**
 * Drifting shapes and glowing dots, layered behind a section's content.
 * Purely decorative: non-interactive and hidden from assistive technology.
 */
const Decor = () => (
  <div className={styles.decor} aria-hidden="true">
    <span className={`${styles.shape} ${styles.shapeSquare}`}></span>
    <span className={`${styles.shape} ${styles.shapeCircle}`}></span>
    <span className={`${styles.shape} ${styles.shapeDiamond}`}></span>
    <span className={`${styles.dot} ${styles.dotOne}`}></span>
    <span className={`${styles.dot} ${styles.dotTwo}`}></span>
    <span className={`${styles.dot} ${styles.dotThree}`}></span>
  </div>
);

export default Decor;
