import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Select, StatCard, Toast } from '../components/ui';
import styles from './Page.module.css';

const GOALS = [
  { value: 'lose_weight', label: 'Схуднення' },
  { value: 'tone',        label: 'Тонус' },
  { value: 'strength',    label: 'Сила' },
];

export default function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: user?.name || '', goal: user?.goal || 'lose_weight' });
  const [saving, setSaving]   = useState(false);
  const [toast, setToast]     = useState('');
  const [toastType, setToastType] = useState('success');

  const showToast = (msg, type = 'success') => {
    setToast(msg); setToastType(type);
    setTimeout(() => setToast(''), 2500);
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const ok = await updateUser(form);
    setSaving(false);
    ok ? showToast(' Профіль оновлено') : showToast('Помилка при збереженні', 'error');
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className={styles.page} style={{ maxWidth: 540 }}>
      <Toast message={toast} type={toastType} />

      <h1 className={styles.title}>Профіль</h1>

      {/* User info */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--brand), var(--brand-dark))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, fontWeight: 700, color: '#0f0f0f',
            fontFamily: "'Playfair Display', serif",
          }}>
            {user?.name?.[0]}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 20 }}>{user?.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text3)' }}>{user?.email}</div>
          </div>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Input label="Ім'я" value={form.name} onChange={set('name')} required />
          <Select label="Ціль тренувань" value={form.goal} onChange={set('goal')}>
            {GOALS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
          </Select>
          <Button type="submit" disabled={saving} size="sm" style={{ alignSelf: 'flex-start' }}>
            {saving ? 'Збереження...' : 'Зберегти зміни'}
          </Button>
        </form>
      </Card>

      {/* User stats */}
      <div className={styles.grid2}>
        <StatCard label="Email"         value={user?.email}    color="var(--text2)" />
        <StatCard label="Поточна вага"  value={user?.weight ? `${user.weight} кг` : '—'} color="var(--text2)" />
      </div>

      {/* Contacts */}
      <Card>
        <h3 className={styles.card_title}>Контакти ELLIPSE</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { icon: '📞', label: '+38 (095) 813-32-46', href: 'tel:+380958133246' },
            { icon: '📘', label: 'ellipse.fitness.hall', href: 'https://facebook.com/ellipse.fitness.hall' },
            { icon: '📍', label: 'вул. Головна, 204Б', href: null },
            { icon: '🕐', label: 'Пн–Пт: 08:00–22:00 · Сб–Нд: 09:00–20:00', href: null },
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 }}>
              <span style={{ width: 24, textAlign: 'center' }}>{c.icon}</span>
              {c.href
                ? <a href={c.href} style={{ color: 'var(--text2)' }} target="_blank" rel="noreferrer">{c.label}</a>
                : <span style={{ color: 'var(--text2)' }}>{c.label}</span>
              }
            </div>
          ))}
        </div>
      </Card>

      {/* Logout */}
      <Button onClick={handleLogout} variant="ghost" style={{ alignSelf: 'flex-start' }}>
         Вийти з акаунту
      </Button>
    </div>
  );
}