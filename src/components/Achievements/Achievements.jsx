import { useState } from "react";
import styles from "./Achievements.module.scss";
import useScrollReveal from "../../hooks/useScrollReveal";

// Kept as data so further achievements are a one-line addition here rather
// than another block of JSX.
const achievements = [
  {
    id: "smit-mun-2024",
    title: "SMIT MUN 2024",
    image:
      "https://res.cloudinary.com/dhry5xscm/image/upload/v1726055850/nitsmun/WhatsApp_Image_2024-09-11_at_12.46.33_PM_z5rlcl.webp",
  },
];

const AchievementCard = ({ achievement }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {imageFailed ? (
          <div className={styles.fallback} aria-hidden="true">
            <i className="fa-solid fa-award"></i>
          </div>
        ) : (
          <img
            src={achievement.image}
            alt={achievement.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <h3 className={styles.cardTitle}>{achievement.title}</h3>
    </article>
  );
};

const Achievements = () => {
  const [ref, revealed] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`${styles.container} ${revealed ? styles.revealed : ""}`}
    >
      <h2 className={styles.header}>Achievements</h2>
      <span className={styles.rule} aria-hidden="true"></span>

      <div className={styles.grid}>
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </section>
  );
};

export default Achievements;
