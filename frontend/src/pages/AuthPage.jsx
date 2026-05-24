import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Select } from '../components/ui';
import styles from './AuthPage.module.css';

const GOALS = [
  { value: 'lose_weight', label: 'Схуднення' },
  { value: 'tone',        label: 'Тонус' },
  { value: 'strength',    label: 'Сила' },
];

export default function AuthPage({ mode }) {
  const isLogin = mode === 'login';
  const { login, register, loading, error, setError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', password: '', goal: 'lose_weight', weight: '',
  });

  const set = (k) => (e) => { setError(''); setForm(f => ({ ...f, [k]: e.target.value })); };

  const submit = async (e) => {
    e.preventDefault();
    const ok = isLogin
      ? await login({ email: form.email, password: form.password })
      : await register({ name: form.name, email: form.email, password: form.password, goal: form.goal, weight: form.weight ? parseFloat(form.weight) : undefined });
    if (ok) navigate('/');
  };

  return (
    <div className={styles.page}>
      <div className={styles.brand}>
        <div className={styles.brand_circle}>E</div>
        <span className={styles.brand_name}>ELLIPSE</span>
      </div>
      <p className={styles.brand_sub}>Фітнес-студія · вул. Головна 204Б</p>

      <form onSubmit={submit} className={styles.form}>
        <h2 className={styles.title}>{isLogin ? 'Вхід до акаунту' : 'Реєстрація'}</h2>
        <p className={styles.sub}>{isLogin ? 'Раді бачити тебе знову!' : 'Приєднуйся до ELLIPSE'}</p>

        <div className={styles.fields}>
          {!isLogin && (
            <Input label="Ім'я" placeholder="Анна" value={form.name} onChange={set('name')} required />
          )}
          <Input label="Email" type="email" placeholder="email@example.com" value={form.email} onChange={set('email')} required />
          <Input label="Пароль" type="password" placeholder="Мінімум 6 символів" value={form.password} onChange={set('password')} required />

          {!isLogin && (
            <>
              <Select label="Ціль" value={form.goal} onChange={set('goal')}>
                {GOALS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
              </Select>
              <Input label="Вага (кг) — необов'язково" type="number" placeholder="65" value={form.weight} onChange={set('weight')} />
            </>
          )}

          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" disabled={loading} size="lg" style={{ width: '100%', marginTop: 4 }}>
            {loading ? '...' : isLogin ? 'Увійти' : 'Зареєструватись'}
          </Button>
        </div>

        <p className={styles.switch}>
          {isLogin ? 'Немає акаунту? ' : 'Вже є акаунт? '}
          <Link to={isLogin ? '/register' : '/login'}>
            {isLogin ? 'Зареєструватись' : 'Увійти'}
          </Link>
        </p>
      </form>
    </div>
  );
}