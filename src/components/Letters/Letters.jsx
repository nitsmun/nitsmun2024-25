import { useState, useId } from "react";
import styles from "./Letters.module.scss";
import useScrollReveal from "../../hooks/useScrollReveal";

// Both letters in full. The card shows the opening lines and expands to the
// rest, so nothing is lost but the page is not two walls of text.
const letters = [
  {
    id: "faculty-advisor",
    role: "Faculty Advisor",
    name: "Dr. Debjit Bhowmik",
    photo: "/debjitbhowmick.jpg",
    paragraphs: [
      "Dear Delegates, Since its inception, NITSMUN has been dedicated to building a strong MUN environment in the college. I personally feel that their hard work and attention to detail are commendable. I've been connected to this club for quite some time, and it has never disappointed me. I look forward to seeing it flourish even more in the coming years.",
      "This time, they are planning an even grander three-day annual conference with three very exciting and unique committees. Held under the banner of Incandescence, NITSMUN is ready to welcome all MUNners and non-MUNners from across the country.",
      "To everyone reading this, I encourage you to explore the website to learn more about this club and MUNs in general.",
    ],
  },
  {
    id: "secretary-general",
    role: "Secretary-General",
    name: "Bhaswar Agniwesh",
    photo:
      "https://res.cloudinary.com/dffke2hbp/image/upload/c_fill,g_face,w_800,h_420,q_auto,f_auto/v1728839678/vfl6nchbskzusc9ipnce.jpg",
    paragraphs: [
      "As the Secretary-General of NITSMUN, I am thrilled to share our vision and mission with you all. At NITSMUN, we are dedicated to fostering a culture of rational thinking and honing public speaking skills among our members.",
      "Our aim is not only to simulate United Nations conferences but also to empower individuals with the ability to articulate their perspectives on global affairs. We believe that by mastering the art of diplomacy and public speaking, our members can become effective advocates for change in their communities and beyond.",
      "Furthermore, we are committed to building a vibrant MUNing culture in North Eastern India. By providing platforms for dialogue, debate, and collaboration, we aspire to inspire the next generation of leaders and change-makers in the region.",
      "On behalf of my Secretariat, I welcome you all on this journey of youthful explorations, solving critical concerns, and more importantly voicing your zeal for peace. Ending my envelope with a notion: it takes billions of pounds to stock the weapons, millions of lives to victimise in wars, thousands of soldiers to fight a battle, but only one pen to hunch the harmony!",
    ],
  },
];

const LetterCard = ({ letter }) => {
  const [open, setOpen] = useState(false);
  const baseId = useId();
  const panelId = `${baseId}-rest`;
  const [intro, ...rest] = letter.paragraphs;

  return (
    <article className={`${styles.card} ${open ? styles.open : ""}`}>
      <div className={styles.media}>
        <img src={letter.photo} alt={letter.name} loading="lazy" />
      </div>

      <div className={styles.body}>
        <p className={styles.role}>{letter.role}</p>
        <h3 className={styles.name}>{letter.name}</h3>

        <p className={styles.intro}>{intro}</p>

        <div id={panelId} className={styles.rest}>
          <div className={styles.restInner}>
            {rest.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Show less" : "Read full letter"}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  );
};

const Letters = () => {
  const [ref, revealed] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`${styles.letters} ${revealed ? styles.revealed : ""}`}
    >
      <h2 className="sectionHeading">Letters</h2>
      <span className="sectionRule" aria-hidden="true"></span>
      <p className={styles.lede}>From the people who steer the club.</p>

      <div className={styles.grid}>
        {letters.map((letter) => (
          <LetterCard key={letter.id} letter={letter} />
        ))}
      </div>
    </section>
  );
};

export default Letters;
