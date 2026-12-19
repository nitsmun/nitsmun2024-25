import styles from "./Objective.module.scss";
import useScrollReveal from "../../hooks/useScrollReveal";

// Drawn from the club's own stated mission - the Vision section and the
// Secretary-General's letter - rather than written from scratch.
const objectives = [
  {
    id: "diplomacy",
    icon: "fa-solid fa-handshake",
    title: "Master the art of diplomacy",
    text: "Simulate the United Nations and other deliberative bodies so members learn to negotiate, build consensus and represent a position with conviction.",
  },
  {
    id: "thinking",
    icon: "fa-solid fa-lightbulb",
    title: "Think critically, research deeply",
    text: "Foster rational thinking by asking delegates to research complex global affairs and argue a case on the evidence, not on instinct.",
  },
  {
    id: "speaking",
    icon: "fa-solid fa-microphone-lines",
    title: "Speak with confidence",
    text: "Hone public speaking until members can articulate their perspective clearly, and become effective advocates for change in their communities and beyond.",
  },
  {
    id: "region",
    icon: "fa-solid fa-earth-asia",
    title: "Grow MUN culture in the North East",
    text: "Build a vibrant MUNing culture in North Eastern India by providing platforms for dialogue, debate and collaboration across the region.",
  },
];

const Objective = () => {
  const [ref, revealed] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`${styles.container} ${revealed ? styles.revealed : ""}`}
    >
      <div className={styles.left}>
        <h2 className={`sectionHeading ${styles.objhead}`}>Our Objectives</h2>
        <span
          className="sectionRule sectionRuleStart"
          aria-hidden="true"
        ></span>

        <p className={styles.intro}>
          NITSMUN exists to give students a platform to understand global
          affairs, diplomacy and leadership. In practice, that comes down to
          four things.
        </p>

        <ul className={styles.objList}>
          {objectives.map((objective) => (
            <li key={objective.id} className={styles.objItem}>
              <span className={styles.objIcon} aria-hidden="true">
                <i className={objective.icon}></i>
              </span>
              <div>
                <h3 className={styles.objTitle}>{objective.title}</h3>
                <p className={styles.objText}>{objective.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.right}>
        <div className={styles.objpic}>
          <img
            src="https://res.cloudinary.com/dludtk5vz/image/upload/c_fill,w_900,q_auto,f_auto/v1729794260/WhatsApp_Image_2024-10-24_at_23.46.10_8e456036_cqhovz.jpg"
            alt="Delegates seated in committee during a NITSMUN session"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Objective;
