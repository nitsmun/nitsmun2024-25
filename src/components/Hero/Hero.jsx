import { Link } from "react-router-dom";
import styles from "./Hero.module.scss";

const Hero = () => {
  const logoUrl =
    "https://res.cloudinary.com/dybbffhed/image/upload/v1720263284/qjwddcaqsaptighoydzx.png";

  return (
    <div className={styles.hero}>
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
    </div>
  );
};

export default Hero;
