import { useState, useEffect } from 'react';
import { workoutsApi } from '../api/services';
import { Card, Button, Input, Select, EmptyState, Spinner, StatCard, Toast, Badge } from '../components/ui';
import styles from './Page.module.css';

const TYPES = ['HIIT', 'Пілатес', 'Йога', 'Стретчинг', 'TRX', 'Кардіо', 'Силові', 'Jump Fitness', 'Body Ballet', 'Hip-Hop', 'Contemporary', 'Інше'];
const EMOJI = { HIIT:'⚡', 'Пілатес':'🤸', 'Йога':'🧘', 'Стретчинг':'🦋', TRX:'🔗', 'Кардіо':'❤️', 'Силові':'💪', 'Jump Fitness':'🦘', 'Body Ballet':'🩰', 'Hip-Hop':'🎤', 'Contemporary':'🌊', 'Інше':'🏃' };

const today = () => new Date().toISOString().slice(0, 10);

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [stats, setStats]       = useState(null);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [toast, setToast]       = useState('');
  const [toastType, setToastType] = useState('success');
  const [form, setForm] = useState({ type: 'HIIT', date: today(), duration: '', calories: '', notes: '' });

  const showToast = (msg, type = 'success') => {
    setToast(msg); setToastType(type);
    setTimeout(() => setToast(''), 2500);
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    Promise.all([workoutsApi.getAll(), workoutsApi.getStats()])
      .then(([wRes, sRes]) => {
        setWorkouts(wRes.data.workouts);
        setStats(sRes.data.stats);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.duration) return;
    setSaving(true);
    try {
      const { data } = await workoutsApi.create({
        type: form.type,
        date: form.date,
        duration: parseInt(form.duration),
        calories: parseInt(form.calories) || 0,
        notes: form.notes,
      });
      setWorkouts(prev => [data.workout, ...prev]);
      setStats(prev => ({
        ...prev,
        totalWorkouts: (prev?.totalWorkouts || 0) + 1,
        totalMinutes: (prev?.totalMinutes || 0) + data.workout.duration,
        totalCalories: (prev?.totalCalories || 0) + (data.workout.calories || 0),
      }));
      setForm({ type: 'HIIT', date: today(), duration: '', calories: '', notes: '' });
      setShowForm(false);
      showToast('Тренування додано');
    } catch {
      showToast('Помилка при збереженні', 'error');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      const w = workouts.find(x => x._id === id);
      await workoutsApi.delete(id);
      setWorkouts(prev => prev.filter(x => x._id !== id));
      setStats(prev => ({
        ...prev,
        totalWorkouts: (prev?.totalWorkouts || 1) - 1,
        totalMinutes: (prev?.totalMinutes || 0) - (w?.duration || 0),
        totalCalories: (prev?.totalCalories || 0) - (w?.calories || 0),
      }));
      showToast('Тренування видалено', 'info');
    } catch {
      showToast('Помилка при видаленні', 'error');
    }
  };

  if (loading) return <div className={styles.center}><Spinner size={36} /></div>;

  return (
    <div className={styles.page}>
      <Toast message={toast} type={toastType} />

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className={styles.title}>Мої тренування</h1>
          <p className={styles.sub}>Відстежуй свою активність</p>
        </div>
        <Button onClick={() => setShowForm(v => !v)} variant={showForm ? 'ghost' : 'primary'} size="sm">
          {showForm ? 'Скасувати' : '+ Додати'}
        </Button>
      </header>

      {/* Stats */}
      <div className={styles.grid4}>
        <StatCard label="Всього тренувань"    value={stats?.totalWorkouts ?? 0} />
        <StatCard label="Цього тижня"          value={stats?.thisWeekCount ?? 0} />
        <StatCard label="Хвилин всього"        value={stats?.totalMinutes ?? 0} />
        <StatCard label="Калорій всього"       value={stats?.totalCalories ?? 0} color="var(--success)" />
      </div>

      {/* Form */}
      {showForm && (
        <Card style={{ borderColor: 'var(--brand)' }}>
          <h3 className={styles.card_title}>Нове тренування</h3>
          <form onSubmit={handleAdd}>
            <div className={styles.fields} style={{ marginBottom: 14 }}>
              <Select label="Тип тренування" value={form.type} onChange={set('type')}>
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </Select>
              <Input label="Дата" type="date" value={form.date} onChange={set('date')} required />
              <Input label="Тривалість (хв)" type="number" min="1" placeholder="45" value={form.duration} onChange={set('duration')} required />
              <Input label="Калорії (необов'язково)" type="number" min="0" placeholder="300" value={form.calories} onChange={set('calories')} />
            </div>
            <Input label="Нотатки (необов'язково)" placeholder="Як пройшло тренування..." value={form.notes} onChange={set('notes')} style={{ marginBottom: 14 }} />
            <Button type="submit" disabled={saving}>
              {saving ? 'Збереження...' : 'Зберегти тренування'}
            </Button>
          </form>
        </Card>
      )}

      {/* List */}
      {workouts.length === 0
        ? <EmptyState icon="" title="Ще немає тренувань" desc="Додайте перше тренування, щоб почати відстежувати прогрес" />
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {workouts.map(w => (
              <Card key={w._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 'var(--radius-sm)', background: 'var(--brand-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                    {EMOJI[w.type] || '🏃'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{w.type}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)' }}>{w.date}{w.notes ? ` · ${w.notes}` : ''}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Badge color="var(--info)">{w.duration} хв</Badge>
                  {w.calories > 0 && <Badge color="var(--success)">{w.calories} ккал</Badge>}
                  <button
                    onClick={() => handleDelete(w._id)}
                    style={{ background: 'none', border: 'none', color: 'var(--text3)', fontSize: 18, cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--radius-xs)' }}
                    title="Видалити"
                  >✕</button>
                </div>
              </Card>
            ))}
          </div>
        )
      }
    </div>
  );
}