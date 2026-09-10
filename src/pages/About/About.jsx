import { useEffect } from "react";
import { Faqs, Objective, Vision } from "../../components";
import Decor from "../../components/Decor/Decor";
import styles from "./About.module.scss";

// Composed the same way as the home page: one page-level background, with
// transparent sections stacked inside it.
const About = () => {
  useEffect(() => {
    document.title = "NITSMUN | About Us";
  }, []);

  return (
    <div className={`pageBg ${styles.about}`}>
      <Decor />

      <div className={styles.sections}>
        <Vision />
        <Objective />
        <Faqs />
      </div>
    </div>
  );
};

export default About;
