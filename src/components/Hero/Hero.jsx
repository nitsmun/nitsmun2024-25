import { Link } from "react-router-dom";
import styles from "./Hero.module.scss";
import Decor from "../Decor/Decor";

const Hero = () => {
  const logoUrl =
    "https://res.cloudinary.com/dybbffhed/image/upload/v1720263284/qjwddcaqsaptighoydzx.png";

  const scrollToContent = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: window.innerHeight,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className={styles.hero}>
      <div className={styles.blobs} aria-hidden="true">
        <span className={`${styles.blob} ${styles.blobOne}`}></span>
        <span className={`${styles.blob} ${styles.blobTwo}`}></span>
        <span className={`${styles.blob} ${styles.blobThree}`}></span>
      </div>

      <Decor />

      <div className={styles.loginCont}>
        <Link to="/login">
          <button>SIGN IN</button>
        </Link>
        <Link to="/signup">
          <button className={styles.register}>SIGN UP</button>
        </Link>
      </div>

      <div className={styles.logoitems}>
        <div className={styles.logoHolder}>
          <span className={styles.glow} aria-hidden="true"></span>
          <span
            className={`${styles.ring} ${styles.ringInner}`}
            aria-hidden="true"
          ></span>
          <span
            className={`${styles.ring} ${styles.ringOuter}`}
            aria-hidden="true"
          ></span>
          <img src={logoUrl} alt="Logo" className={styles.logoimage} />
        </div>

        <div className={styles.borderCont}>
          <div className={styles.borderline}></div>
        </div>

        <div className={styles.textarea}>
          <h1 className={styles.heading}>
            <span>NIT&nbsp;</span>Silchar
          </h1>
          <p className={styles.bodyPara}>
            Model United <br /> Nations
          </p>
        </div>
      </div>

      <button
        type="button"
        className={styles.scrollCue}
        onClick={scrollToContent}
        aria-label="Scroll to content"
      >
        <span className={styles.mouse} aria-hidden="true">
          <span className={styles.wheel}></span>
        </span>
      </button>
    </div>
  );
};

export default Hero;
