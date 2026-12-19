import React from "react";
import styles from "./What.module.scss";
import { Link } from "react-router-dom";
import useScrollReveal from "../../hooks/useScrollReveal";
const What = () => {
  const [ref, revealed] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`${styles.container} ${revealed ? styles.revealed : ""}`}
    >
      <h1 className={styles.headtxt}>What is</h1>
      <div className={styles.txtsctn}>
        <h1 className={styles.muntxt}>NITS MUN</h1>
        <p>
          NITSMUN, the National Institute of Technology Model United Nations
          Club, is a dynamic platform cultivating global leaders. Committed to
          fostering diplomacy, critical thinking, and public speaking, NITSMUN
          provides students with opportunities to engage in enriching
          discussions, simulations, and conferences, shaping informed and
          empowered individuals for active participation in
          international affairs
        </p>
        <Link to="/about" className={styles.abtbtn}>
          About
        </Link>
      </div>
    </div>
  );
};
export default What;
