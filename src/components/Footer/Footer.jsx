import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";
import React from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/Events", label: "Events" },
  { to: "/about", label: "About Us" },
  { to: "/team", label: "Secretariat" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/NITSMUN",
    label: "NITSMUN on Facebook",
    icon: "fa-brands fa-facebook-f",
  },
  {
    href: "https://www.instagram.com/nitsmun/",
    label: "NITSMUN on Instagram",
    icon: "fa-brands fa-instagram",
  },
  {
    href: "https://www.youtube.com/@nitsmun384",
    label: "NITSMUN on YouTube",
    icon: "fa-brands fa-youtube",
  },
  {
    href: "https://www.linkedin.com/company/nit-silchar-model-united-nations",
    label: "NITSMUN on LinkedIn",
    icon: "fa-brands fa-linkedin-in",
  },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.brandHead}>
            <img
              className={styles.brandLogo}
              src="https://res.cloudinary.com/dybbffhed/image/upload/v1720419652/mf2h9pxyvxylqialegvn.png"
              alt="NITSMUN logo"
            />
            <div className={styles.brandNames}>
              <p className={styles.brandName}>NITSMUN</p>
              <p className={styles.brandSub}>Model United Nations</p>
            </div>
          </div>

          <p className={styles.tagline}>
            Cultivating global leaders through diplomacy, critical thinking and
            public speaking at NIT Silchar.
          </p>

          <div className={styles.socials}>
            {socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <i className={social.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>

        <nav className={styles.column} aria-label="Footer">
          <h2 className={styles.columnTitle}>Explore</h2>
          <ul className={styles.list}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Contact Info</h2>
          <ul className={styles.list}>
            <li className={styles.item}>
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
              <a href="tel:+919332431234">+91 9332431234</a>
            </li>
            <li className={styles.item}>
              <i className="fa-solid fa-envelope" aria-hidden="true"></i>
              <span className={styles.stack}>
                <a href="mailto:nitsmun@nits.ac.in">nitsmun@nits.ac.in</a>
                <span className={styles.subLabel}>Official Email</span>
              </span>
            </li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Address</h2>
          <ul className={styles.list}>
            <li className={styles.item}>
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              <span>
                NIT Silchar
                <br />
                Silchar, Assam
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} NITSMUN. All rights reserved.
          <span className={styles.divider}>|</span>
          Built by the{" "}
          <Link to="/team" className={styles.credit}>
            NITSMUN Technical Team
          </Link>
          .
        </p>
      </div>
    </footer>
  );
};

export default Footer;
