import { useState, useEffect } from 'react';
import { progressApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, EmptyState, Spinner, StatCard, Toast } from '../components/ui';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import styles from './Page.module.css';

export default function ProgressPage() {
  const { user, updateUser } = useAuth();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [weight, setWeight]   = useState('');
  const [notes, setNotes]     = useState('');
  const [saving, setSaving]   = useState(false);
  const [toast, setToast]     = useState('');
  const [toastType, setToastType] = useState('success');

  const showToast = (msg, type = 'success') => {
    setToast(msg); setToastType(type);
    setTimeout(() => setToast(''), 2500);
  };

  useEffect(() => {
    progressApi.getAll()
      .then(res => setEntries(res.data.progress))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const val = parseFloat(weight);
    if (!val || val < 20 || val > 300) return;
    setSaving(true);
    try {
      const { data } = await progressApi.add({
        weight: val,
        date: new Date().toISOString().slice(0, 10),
        notes,
      });
      setEntries(prev => [...prev, data.progress]);
      await updateUser({ weight: val });
      setWeight(''); setNotes('');
      showToast('Вагу збережено');
    } catch {
      showToast('Помилка при збереженні', 'error');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await progressApi.delete(id);
      setEntries(prev => prev.filter(e => e._id !== id));
      showToast('Запис видалено', 'info');
    } catch { showToast('Помилка', 'error'); }
  };

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const first  = sorted[0];
  const last   = sorted[sorted.length - 1];
  const diff   = first && last ? (last.weight - first.weight).toFixed(1) : null;
  const chartData = sorted.map(e => ({ date: e.date.slice(5), weight: e.weight }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: 'var(--dark3)', border: '1px solid var(--dark5)', borderRadius: 8, padding: '8px 14px', fontSize: 13 }}>
        <p style={{ color: 'var(--text3)', marginBottom: 2 }}>{label}</p>
        <p style={{ color: 'var(--brand)', fontWeight: 600 }}>{payload[0].value} кг</p>
      </div>
    );
  };

  if (loading) return <div className={styles.center}><Spinner size={36} /></div>;

  return (
    <div className={styles.page}>
      <Toast message={toast} type={toastType} />

      <header className={styles.page_header}>
        <h1 className={styles.title}>Прогрес ваги</h1>
        <p className={styles.sub}>Відстежуй зміни своєї ваги</p>
      </header>

      {/* Add weight form */}
      <Card style={{ borderColor: 'var(--brand)' }}>
        <h3 className={styles.card_title}>Записати вагу</h3>
        <form onSubmit={handleAdd}>
          <div className={styles.fields} style={{ marginBottom: 14 }}>
            <Input
              label="Поточна вага (кг)"
              type="number"
              step="0.1"
              min="20"
              max="300"
              placeholder="65.5"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              required
            />
            <Input
              label="Нотатки (необов'язково)"
              placeholder="Ранкове зважування..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={saving}>
            {saving ? 'Збереження...' : 'Зберегти'}
          </Button>
        </form>
      </Card>

      {/* Stats */}
      {sorted.length >= 2 && (
        <div className={styles.grid4}>
          <StatCard label="Початкова вага"  value={`${first.weight} кг`} color="var(--text2)" />
          <StatCard label="Поточна вага"    value={`${last.weight} кг`} />
          <StatCard
            label="Зміна"
            value={`${Number(diff) > 0 ? '+' : ''}${diff} кг`}
            color={Number(diff) > 0 ? 'var(--danger)' : 'var(--success)'}
          />
          <StatCard label="Записів"         value={entries.length} color="var(--text2)" />
        </div>
      )}

      {/* Chart */}
      {chartData.length >= 2 && (
        <Card>
          <h3 className={styles.card_title}>Графік ваги</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 0, left: -16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--dark4)" />
              <XAxis dataKey="date" tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={['auto', 'auto']} tick={{ fill: 'var(--text3)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="var(--brand)"
                strokeWidth={2.5}
                dot={{ r: 4, fill: 'var(--brand)', strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* History */}
      {entries.length === 0
        ? <EmptyState title="Ще немає записів" desc="Додайте першу вагу, щоб почати відстежувати прогрес" />
        : (
          <Card>
            <h3 className={styles.card_title}>Історія</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[...sorted].reverse().map(e => (
                <div key={e._id} className={styles.list_row}>
                  <div>
                    <span style={{ fontWeight: 500 }}>{e.weight} кг</span>
                    {e.notes && <span className={styles.muted}> · {e.notes}</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className={styles.muted}>{e.date}</span>
                    <button
                      onClick={() => handleDelete(e._id)}
                      style={{ background: 'none', border: 'none', color: 'var(--text3)', fontSize: 16, cursor: 'pointer', padding: '2px 6px' }}
                    >✕</button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )
      }
    </div>
  );
}