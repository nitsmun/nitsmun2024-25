import styles from "./Vision.module.scss";
import useScrollReveal from "../../hooks/useScrollReveal";

const Vision = () => {
  const [ref, revealed] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`${styles.wrapper} ${revealed ? styles.revealed : ""}`}
    >
      <div className={styles.content}>
        <div className={styles.imagebox}>
          <img
            src="https://res.cloudinary.com/dludtk5vz/image/upload/c_fill,w_900,q_auto,f_auto/v1729794261/WhatsApp_Image_2024-10-24_at_23.46.14_1ded024c_sglf5j.jpg"
            alt="NITSMUN delegates gathered at a conference"
            loading="lazy"
          />
        </div>

        <div className={styles.textbox}>
          <h2 className="sectionHeading">Our Vision</h2>
          <span
            className="sectionRule sectionRuleStart"
            aria-hidden="true"
          ></span>

          <p className={styles.text}>
            The National Institute of Technology Model United Nations Club aims
            to empower students by providing a platform to enhance their
            understanding of global affairs, diplomacy, and leadership. Through
            engaging conferences and activities, we foster critical thinking,
            public speaking, and teamwork, preparing members for active
            participation in international discourse and promoting a sense of
            global citizenship.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Vision;
