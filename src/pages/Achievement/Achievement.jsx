import { useEffect } from "react";
import Achievements from "../../components/Achievements/Achievements";
import styles from "./Achievement.module.scss";

// This page used to carry its own copy of the achievements carousel, which
// drifted from the one on the home page. It now renders the shared component,
// so both stay in step.
const Achievement = () => {
  useEffect(() => {
    document.title = "NITSMUN | Achievements";
  }, []);

  return (
    <div className={styles.container}>
      <Achievements />
    </div>
  );
};

export default Achievement;
