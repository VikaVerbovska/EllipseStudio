import { useState, useEffect } from 'react';
import { classesApi, bookingsApi } from '../api/services';
import { Card, Button, EmptyState, Spinner, Toast } from '../components/ui';
import styles from './Page.module.css';

const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
const EMOJI = { HIIT:'⚡', 'Пілатес':'🤸', 'Йога':'🧘', 'Стретчинг':'🦋', TRX:'🔗', 'Кардіо':'❤️', 'Силові':'💪', 'Jump Fitness':'🦘', 'Body Ballet':'🩰', 'Hip-Hop':'🎤', 'Contemporary':'🌊', 'Для вагітних':'🤱' };

export default function SchedulePage() {
  const [activeDay, setActiveDay] = useState('Пн');
  const [classes, setClasses]     = useState([]);
  const [bookedIds, setBookedIds] = useState(new Set());
  const [loading, setLoading]     = useState(true);
  const [toast, setToast]         = useState('');
  const [toastType, setToastType] = useState('success');

  const showToast = (msg, type = 'success') => {
    setToast(msg); setToastType(type);
    setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => {
    Promise.all([
      classesApi.getAll(),
      bookingsApi.getAll(),
    ]).then(([cRes, bRes]) => {
      setClasses(cRes.data.classes);
      setBookedIds(new Set(bRes.data.bookings.map(b => b.classId?._id)));
    }).finally(() => setLoading(false));
  }, []);

  const filtered = classes.filter(c => c.day === activeDay);

  const toggleBook = async (cls) => {
    const isBooked = bookedIds.has(cls._id);
    try {
      if (isBooked) {
        await bookingsApi.cancel(cls._id);
        setBookedIds(prev => { const s = new Set(prev); s.delete(cls._id); return s; });
        showToast(`Запис на «${cls.name}» скасовано`, 'info');
      } else {
        await bookingsApi.create(cls._id);
        setBookedIds(prev => new Set([...prev, cls._id]));
        showToast(` Ви записані на «${cls.name}»`);
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Помилка', 'error');
    }
  };

  return (
    <div className={styles.page}>
      <Toast message={toast} type={toastType} />

      <header className={styles.page_header}>
        <h1 className={styles.title}>Розклад занять</h1>
        <p className={styles.sub}>Понад 200 тренувань на тиждень · Пн–Пт 08:00–22:00</p>
      </header>

      <div className={styles.days_row}>
        {DAYS.map(d => (
          <button key={d} onClick={() => setActiveDay(d)} className={`${styles.day_btn} ${activeDay === d ? styles.day_btn_active : ''}`}>
            {d}
          </button>
        ))}
      </div>

      {loading
        ? <div className={styles.center}><Spinner size={36} /></div>
        : filtered.length === 0
        ? <EmptyState icon="🗓️" title="Немає занять" desc="У цей день занять не заплановано" />
        : (
          <div className={styles.grid3}>
            {filtered.map(cls => (
              <Card key={cls._id} accent={cls.color}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 2 }}>
                      {EMOJI[cls.name] || '🏃'} {cls.name}
                    </div>
                    {cls.trainer && <div style={{ fontSize: 12, color: 'var(--text3)' }}>{cls.trainer}</div>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: cls.color }}>{cls.time}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{cls.spots} місць</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 14 }}>📍 {cls.location}</div>
                <Button
                  variant={bookedIds.has(cls._id) ? 'ghost' : 'outline'}
                  size="sm"
                  onClick={() => toggleBook(cls)}
                  style={{ width: '100%' }}
                >
                  {bookedIds.has(cls._id) ? '✓ Записана' : 'Записатись'}
                </Button>
              </Card>
            ))}
          </div>
        )
      }
    </div>
  );
}