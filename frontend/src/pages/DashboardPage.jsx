import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { workoutsApi, bookingsApi } from '../api/services';
import { Card, StatCard, Spinner, EmptyState } from '../components/ui';
import styles from './Page.module.css';

const GOALS_UA = { 
  lose_weight: 'Схуднення', 
  tone: 'Тонус', 
  strength: 'Сила' 
};

const REC_MAP = {
  lose_weight: { icon: '🔥', label: 'Схуднення', types: ['HIIT', 'Jump Fitness', 'Кардіо'], tip: 'Займайтесь 4–5 разів на тиждень з кардіо-акцентом' },
  tone:        { icon: '✨', label: 'Тонус',      types: ['Пілатес', 'Стретчинг', 'Йога'],   tip: '3–4 рази на тиждень з фокусом на якість виконання' },
  strength:    { icon: '💪', label: 'Сила',       types: ['Силові', 'TRX'],                  tip: '3 рази на тиждень із достатнім відпочинком між тренуваннями' },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats]     = useState(null);
  const [bookings, setBookings] = useState([]);
  const [recentW, setRecentW] = useState([]);
  const [loading, setLoading] = useState(true);

  const rec = REC_MAP[user?.goal] || REC_MAP.lose_weight;

  useEffect(() => {
    Promise.all([
      workoutsApi.getStats(),
      workoutsApi.getAll(),
      bookingsApi.getAll(),
    ]).then(([statsRes, workRes, bookRes]) => {
      setStats(statsRes.data.stats);
      setRecentW(workRes.data.workouts.slice(0, 4));
      setBookings(bookRes.data.bookings.slice(0, 3));
    }).catch(err => console.error("Помилка:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className={styles.center}><Spinner size={36} /></div>;

  return (
    <div className={styles.page}>
      <header className={styles.page_header}>
        <h1 className={styles.title}>Привіт, {user?.name?.split(' ')[0]}!</h1>
        <p className={styles.sub}>
          Ціль: <span style={{ color: 'var(--brand)', fontWeight: 'bold', marginLeft: '5px' }}>
            {GOALS_UA[user?.goal] || 'Сила'}
          </span>
        </p>
      </header>

      <div className={styles.grid4}>
        <StatCard label="Тренувань цього тижня"  value={stats?.thisWeekCount  ?? 0} />
        <StatCard label="Хвилин активності"       value={stats?.thisWeekMinutes ?? 0} />
        <StatCard label="Спалено калорій"          value={stats?.thisWeekCalories ?? 0} />
        <StatCard label="Поточна вага"             value={user?.weight ? `${user.weight} кг` : '—'} color="var(--text2)" />
      </div>

      <Card style={{ 
        background: '#222222', 
        borderColor: '#ffffff', 
        padding: '1.5rem',
        borderWidth: '1px'
      }}>
        <div style={{ fontSize: 36, marginBottom: 10 }}>{rec.icon}</div>
        
        <h3 style={{ fontSize: 20, marginBottom: 12, color: '#ffffff', fontFamily: "'Playfair Display', serif" }}>
          Рекомендації для цілі «{rec.label}»
        </h3>
        
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          {rec.types.map(t => (
            <span 
              key={t} 
              style={{ 
                background: 'rgba(255, 209, 220, 0.15)', 
                color: '#ffd1dc',
                border: '1px solid #ffd1dc', 
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: '700',
                textTransform: 'uppercase'
              }}
            >
              {t}
            </span>
          ))}
        </div>
        
        <p style={{ fontSize: 14, color: '#e0e0e0', lineHeight: '1.5' }}>
          <span style={{ marginRight: '5px' }}>💡</span> {rec.tip}
        </p>
      </Card>

      <div className={styles.grid2}>
        <Card>
          <h3 className={styles.card_title}>Мої записи</h3>
          {bookings.length === 0
            ? <EmptyState icon="" title="Немає записів" desc={<Link to="/schedule" style={{color: 'var(--brand)'}}>Переглянути розклад →</Link>} />
            : bookings.map(b => b.classId && (
              <div key={b._id} className={styles.list_row}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: b.classId.color || 'var(--brand)' }} />
                  <span>{b.classId.name}</span>
                </div>
                <span className={styles.muted}>{b.classId.day} {b.classId.time}</span>
              </div>
            ))
          }
        </Card>

        <Card>
          <h3 className={styles.card_title}>Останні тренування</h3>
          {recentW.length === 0
            ? <EmptyState icon="" title="Немає тренувань" desc={<Link to="/workouts" style={{color: 'var(--brand)'}}>Додати тренування →</Link>} />
            : recentW.map(w => (
              <div key={w._id} className={styles.list_row}>
                <span>{w.type}</span>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span className={styles.muted}>{w.duration} хв</span>
                  <span className={styles.muted}>{w.date}</span>
                </div>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
}