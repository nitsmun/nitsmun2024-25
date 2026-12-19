import styles from "./Auth.module.scss";

/**
 * Backdrop for the sign in / sign up pages: a globe of meridians and
 * parallels with a delegate network traced over it.
 *
 * Drawn rather than photographed, so it stays crisp at any size, costs no
 * network request, and cannot break the way a hosted image can.
 */
const AuthArt = () => (
  <div className={styles.art} aria-hidden="true">
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="authGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#297ec4" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#297ec4" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="300" cy="300" r="250" fill="url(#authGlow)" />

      {/* Globe */}
      <g className={styles.globe}>
        <circle cx="300" cy="300" r="190" />
        <ellipse cx="300" cy="300" rx="76" ry="190" />
        <ellipse cx="300" cy="300" rx="146" ry="190" />
        <line x1="110" y1="300" x2="490" y2="300" />
        <path d="M133 205 H467" />
        <path d="M133 395 H467" />
        <path d="M170 140 H430" />
        <path d="M170 460 H430" />
      </g>

      {/* Delegate network */}
      <g className={styles.network}>
        <path d="M188 214 L300 168 L423 236 L392 372 L246 404 Z" />
        <path d="M300 168 L392 372" />
        <path d="M188 214 L392 372" />
        <path d="M246 404 L423 236" />
      </g>

      <g className={styles.nodes}>
        <circle cx="188" cy="214" r="6" />
        <circle cx="300" cy="168" r="6" />
        <circle cx="423" cy="236" r="6" />
        <circle cx="392" cy="372" r="6" />
        <circle cx="246" cy="404" r="6" />
      </g>
    </svg>
  </div>
);

export default AuthArt;
