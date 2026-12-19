import { useState, useEffect, useRef } from "react";
import styles from "./Navbar.module.scss";
import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/events", label: "Events" },
  { to: "/about", label: "About Us" },
  { to: "/team", label: "Secretariat" },
  { to: "/gallery", label: "Gallery" },
  // { to: "/blog", label: "Blog" },
];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navbarRef = useRef(null);
  const { pathname } = useLocation();

  // The CTA reflects the auth page you are on, and defaults to Sign In.
  // The CTA offers the action you are not currently on: Sign Up while you are
  // signing in, Sign In everywhere else.
  const authLink =
    pathname === "/login"
      ? { to: "/signup", label: "Sign Up" }
      : { to: "/login", label: "Sign In" };

  const toggleMenu = () => {
    if (isMobile) {
      setMobileMenu((open) => !open);
    }
  };

  const closeMenu = () => {
    if (isMobile) {
      setMobileMenu(false);
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      const mobileCheck = window.innerWidth < 1000;
      setIsMobile(mobileCheck);
      if (!mobileCheck) setMobileMenu(false);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target) &&
        isMobile &&
        mobileMenu
      ) {
        setMobileMenu(false);
      }
    };

    if (mobileMenu && isMobile) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [mobileMenu, isMobile]);

  // While the drawer is open, close it on Escape and stop the page behind it
  // from scrolling.
  useEffect(() => {
    if (!mobileMenu || !isMobile) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMobileMenu(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenu, isMobile]);

  return (
    <header className={styles.navbar} ref={navbarRef}>
      <NavLink to="/" className={styles.brand} onClick={closeMenu}>
        <span className={styles.brandMark}>
          <img
            src="https://res.cloudinary.com/dybbffhed/image/upload/v1720419652/mf2h9pxyvxylqialegvn.png"
            alt="NITSMUN Logo"
          />
        </span>
        <span className={styles.brandText}>
          <span className={styles.brandName}>NITSMUN</span>
          <span className={styles.brandSub}>NIT Silchar</span>
        </span>
      </NavLink>

      <nav
        id="primary-navigation"
        aria-label="Primary"
        className={`${styles.ul} ${mobileMenu ? styles.open : ""}`}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={closeMenu}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.actions}>
        <NavLink
          to={authLink.to}
          onClick={closeMenu}
          className={styles.register}
        >
          {authLink.label}
        </NavLink>

        <button
          type="button"
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenu}
          aria-controls="primary-navigation"
        >
          <i
            className={`fa ${mobileMenu ? "fa-times" : "fa-bars"}`}
            aria-hidden="true"
          ></i>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
