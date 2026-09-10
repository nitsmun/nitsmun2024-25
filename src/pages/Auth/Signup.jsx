import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./Auth.module.scss";
import AuthArt from "./AuthArt";

const LOGO =
  "https://res.cloudinary.com/dybbffhed/image/upload/v1720419652/mf2h9pxyvxylqialegvn.png";

// Front end only: no authentication provider is wired up yet.
const NOT_CONNECTED =
  "Sign up isn't connected yet — this is a front-end preview.";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.title = "NITSMUN | Sign Up";
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setNotice("Those passwords don't match.");
      return;
    }

    setNotice(NOT_CONNECTED);
  };

  const handleGoogle = () => {
    setNotice(
      "Google sign-up isn't connected yet — this is a front-end preview.",
    );
  };

  return (
    <div className={`pageBg ${styles.auth}`}>
      <AuthArt />

      <div className={styles.card}>
        <div className={styles.brand}>
          <img src={LOGO} alt="NITSMUN logo" />
          <div>
            <h1 className={styles.title}>Create your account</h1>
            <p className={styles.subtitle}>Join the NITSMUN community</p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              minLength={8}
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="signup-confirm">Confirm password</label>
            <input
              id="signup-confirm"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              minLength={8}
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className={styles.submit}>
            Create Account
          </button>
        </form>

        <div className={styles.divider}>or</div>

        <button type="button" className={styles.google} onClick={handleGoogle}>
          <i className="fa-brands fa-google" aria-hidden="true"></i>
          Continue with Google
        </button>

        {notice && (
          <p className={styles.notice} role="status" aria-live="polite">
            {notice}
          </p>
        )}

        <p className={styles.switch}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
