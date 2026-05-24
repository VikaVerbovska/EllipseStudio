import styles from './ui.module.css';

// ── Button ──────────────────────────────────────────────
export function Button({ children, onClick, variant = 'primary', size = 'md', disabled, style, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={`${styles.btn} ${styles[`btn_${variant}`]} ${styles[`btn_${size}`]}`}
    >
      {children}
    </button>
  );
}

// ── Card ────────────────────────────────────────────────
export function Card({ children, style, onClick, accent }) {
  return (
    <div
      onClick={onClick}
      style={{ borderLeft: accent ? `3px solid ${accent}` : undefined, ...style }}
      className={`${styles.card} ${onClick ? styles.card_clickable : ''}`}
    >
      {children}
    </div>
  );
}

// ── Input ───────────────────────────────────────────────
export function Input({ label, error, ...props }) {
  return (
    <div className={styles.field}>
      {label && <label className={styles.label}>{label}</label>}
      <input className={`${styles.input} ${error ? styles.input_error : ''}`} {...props} />
      {error && <span className={styles.field_error}>{error}</span>}
    </div>
  );
}

// ── Select ──────────────────────────────────────────────
export function Select({ label, children, ...props }) {
  return (
    <div className={styles.field}>
      {label && <label className={styles.label}>{label}</label>}
      <select className={styles.select} {...props}>{children}</select>
    </div>
  );
}

// ── Badge ───────────────────────────────────────────────
export function Badge({ children, color = 'var(--brand)' }) {
  return (
    <span className={styles.badge} style={{ color, background: color + '22' }}>
      {children}
    </span>
  );
}

// ── Spinner ─────────────────────────────────────────────
export function Spinner({ size = 24 }) {
  return (
    <span className={styles.spinner} style={{ width: size, height: size }} aria-label="Завантаження" />
  );
}

// ── Empty State ─────────────────────────────────────────
export function EmptyState({ icon, title, desc }) {
  return (
    <div className={styles.empty}>
      <div className={styles.empty_icon}>{icon}</div>
      <p className={styles.empty_title}>{title}</p>
      {desc && <p className={styles.empty_desc}>{desc}</p>}
    </div>
  );
}

// ── Toast ───────────────────────────────────────────────
export function Toast({ message, type = 'success' }) {
  if (!message) return null;
  return (
    <div className={`${styles.toast} ${styles[`toast_${type}`]}`}>{message}</div>
  );
}

// ── Stat Card ───────────────────────────────────────────
export function StatCard({ label, value, color }) {
  return (
    <div className={styles.stat}>
      <p className={styles.stat_label}>{label}</p>
      <p className={styles.stat_value} style={{ color: color || 'var(--brand)' }}>{value}</p>
    </div>
  );
}