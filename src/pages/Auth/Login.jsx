import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./Auth.module.scss";
import AuthArt from "./AuthArt";

const LOGO =
  "https://res.cloudinary.com/dybbffhed/image/upload/v1720419652/mf2h9pxyvxylqialegvn.png";

// Front end only: no authentication provider is wired up yet.
const NOT_CONNECTED =
  "Sign in isn't connected yet — this is a front-end preview.";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.title = "NITSMUN | Sign In";
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice(NOT_CONNECTED);
  };

  const handleGoogle = () => {
    setNotice(
      "Google sign-in isn't connected yet — this is a front-end preview.",
    );
  };

  return (
    <div className={`pageBg ${styles.auth}`}>
      <AuthArt />

      <div className={styles.card}>
        <div className={styles.brand}>
          <img src={LOGO} alt="NITSMUN logo" />
          <div>
            <h1 className={styles.title}>Welcome back</h1>
            <p className={styles.subtitle}>Sign in to your NITSMUN account</p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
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
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className={styles.submit}>
            Sign In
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
          Don&apos;t have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
