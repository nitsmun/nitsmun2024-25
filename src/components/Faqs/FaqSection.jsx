import { useState, useId } from "react";
import { Link } from "react-router-dom";
import styles from "./FaqSection.module.scss";
import useScrollReveal from "../../hooks/useScrollReveal";

const faqData = [
  {
    id: "what-is-nitsmun",
    question: "What is NITSMUN?",
    answer:
      "NITSMUN is the Model United Nations club of NIT Silchar. We simulate the workings of the United Nations and other deliberative bodies, giving students a platform to build diplomacy, research, critical thinking and public speaking skills.",
  },
  {
    id: "what-happens",
    question: "What actually happens at a Model UN conference?",
    answer:
      "You are assigned a country or a personality to represent in a committee, and you argue their position on a set agenda. Sessions involve formal debate, negotiation between blocs, and drafting resolutions, all governed by rules of procedure that the Executive Board explains as the conference goes on.",
  },
  {
    id: "beginners",
    question: "Do I need prior MUN experience to take part?",
    answer:
      "No. Our conferences are built to be accessible to first-timers as well as experienced delegates. Every session is designed to be interactive, and the Executive Board guides newcomers through procedure. Attending our Mock MUN beforehand is the easiest way to get comfortable.",
  },
  {
    id: "who-can-join",
    question: "Is it only open to NIT Silchar students?",
    answer:
      "No. Registration is open to delegates from within NIT Silchar, from other institutions in Silchar, and from outside the city. Each category has its own registration details, which you will find on the registration page.",
  },
  {
    id: "committees",
    question: "Which committees does NITSMUN run?",
    answer:
      "The line-up changes with each conference. Committees we run regularly include the UNSC, the UNHRC, an All India Political Parties Meet, specialised and historical committees, and the International Press Corps for delegates who would rather write and photograph than speak.",
  },
  {
    id: "portfolio",
    question: "How are committees and portfolios allotted?",
    answer:
      "You submit ranked committee preferences and portfolio choices when you register, and you can browse the available portfolios in the portfolio matrix linked on that page. Because places in each committee are limited, preferences are taken into account but cannot be guaranteed.",
  },
  {
    id: "fee",
    question: "What does the registration fee cover?",
    answer:
      "Registration covers entry to the conference and an official delegate kit. For delegates attending under Incandescence, it also includes access to the festival's pro-shows and artist line-ups. Fees differ by delegate category, and the current figures are shown on the registration page.",
  },
  {
    id: "accommodation",
    question: "Is accommodation available for outstation delegates?",
    answer:
      "Accommodation can be requested while registering — there is a field for it on the form. Tell us there if you need it, and the Delegate Affairs team will get in touch with the arrangements.",
  },
  {
    id: "contact",
    question: "How do I get in touch with the team?",
    answer: null, // rendered with a link below
  },
];

const FaqItem = ({ item, isOpen, onToggle }) => {
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  return (
    <div className={`${styles.faqItem} ${isOpen ? styles.open : ""}`}>
      <h3 className={styles.questionHeading}>
        <button
          type="button"
          id={buttonId}
          className={styles.faqQuestion}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <span className={styles.faqIcon} aria-hidden="true">
            <i className="fa-solid fa-chevron-down"></i>
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={styles.faqPanel}
      >
        <div className={styles.faqAnswer}>
          {item.answer ?? (
            <>
              Write to us at{" "}
              <a href="mailto:nitsmun@nits.ac.in">nitsmun@nits.ac.in</a>, reach
              us through the <Link to="/contact">contact page</Link>, or message
              us on any of the social channels linked in the footer.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const FaqSection = () => {
  const [openId, setOpenId] = useState(null);
  const [ref, revealed] = useScrollReveal();

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <section
      ref={ref}
      className={`${styles.faqSection} ${revealed ? styles.revealed : ""}`}
    >
      <div className={styles.inner}>
        <h2 className="sectionHeading">Frequently Asked Questions</h2>
        <span className="sectionRule" aria-hidden="true"></span>

        <div className={styles.faqList}>
          {faqData.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
