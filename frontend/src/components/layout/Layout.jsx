import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Layout.module.css';

const NAV_ITEMS = [
  { to: '/',               label: 'Головна'       },
  { to: '/schedule',       label: 'Розклад'       },
  { to: '/workouts',       label: 'Тренування'    },
  { to: '/progress',       label: 'Прогрес'       },
  { to: '/recommendations', label: 'Рекомендації'  },
  { to: '/profile',        label: 'Профіль'       },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className={styles.shell}>
      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.header_logo}>
          <div className={styles.logo_circle}>E</div>
          <span className={styles.logo_text}>ELLIPSE</span>
        </div>

        <nav className={styles.desktop_nav}>
          {NAV_ITEMS.map(n => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `${styles.nav_link} ${isActive ? styles.nav_active : ''}`}>
             {n.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.header_right}>
          {user && (
            <div className={styles.user_chip}>
              <div className={styles.user_avatar}>{user.name?.[0]}</div>
              <span className={styles.user_name}>{user.name.split(' ')[0]}</span>
            </div>
          )}
          <button onClick={() => setMobileOpen(v => !v)} className={styles.hamburger} aria-label="Меню">
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className={styles.mobile_overlay} onClick={() => setMobileOpen(false)}>
          <nav className={styles.mobile_menu} onClick={e => e.stopPropagation()}>
            {NAV_ITEMS.map(n => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `${styles.mobile_link} ${isActive ? styles.mobile_active : ''}`}>
                <span>{n.icon}</span> {n.label}
              </NavLink>
            ))}
            <button onClick={handleLogout} className={styles.mobile_logout}>Вийти</button>
          </nav>
        </div>
      )}

      {/* ── Main ── */}
      <main className={styles.main}>
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <span>© ELLIPSE Fitness Studio</span>
        <span>·</span>
        <span>вул. Головна 204Б</span>
        <span>·</span>
        <a href="tel:+380958133246">+38 (095) 813-32-46</a>
      </footer>
    </div>
  );
}