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
      {/* A committee hall behind the gradient, the way the home page sits on a
          photo - a different one, so the two pages do not look alike. */}
      <div className={styles.photo} aria-hidden="true"></div>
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
