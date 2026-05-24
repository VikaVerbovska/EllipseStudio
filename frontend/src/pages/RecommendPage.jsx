import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { classesApi } from '../api/services';
import { Card, EmptyState, Spinner } from '../components/ui';
import styles from './Page.module.css';

const GOALS_UA = { lose_weight: 'Схуднення', tone: 'Тонус', strength: 'Сила' };

const RECOMMENDATIONS = {
  lose_weight: {
    icon: '🔥',
    label: 'Схуднення',
    categories: ['cardio'], // Системна категорія для фільтрації
    types: ['HIIT', 'Jump Fitness', 'Кардіо'],
    desc: 'Інтенсивні кардіо-тренування для максимального спалювання калорій та прискорення метаболізму.',
    tip: 'Займайтесь 4–5 разів на тиждень. Поєднуй тренування з помірним дефіцитом калорій.',
    weeks: [
      { label: 'Тиждень 1–2', desc: 'Починай з 3 кардіо-тренувань по 30 хв' },
      { label: 'Тиждень 3–4', desc: 'Додай HIIT 2 рази на тиждень' },
      { label: 'Тиждень 5+', desc: '4–5 тренувань, чергуй типи для кращого результату' },
    ],
  },
  tone: {
    icon: '✨',
    label: 'Тонус',
    categories: ['stretch', 'pilates'],
    types: ['Пілатес', 'Стретчинг', 'Йога'],
    desc: 'М\'які, але ефективні тренування для покращення рельєфу тіла, гнучкості та постави.',
    tip: 'Займайся 3–4 рази на тиждень, фокусуйся на якості, а не кількості.',
    weeks: [
      { label: 'Тиждень 1–2', desc: '2 заняття пілатесом + 1 йога' },
      { label: 'Тиждень 3–4', desc: 'Додай стретчинг для покращення гнучкості' },
      { label: 'Тиждень 5+', desc: '4 тренування на тиждень, розширюй програму' },
    ],
  },
  strength: {
    icon: '💪',
    label: 'Сила',
    categories: ['strength'],
    types: ['Силові', 'TRX'],
    desc: 'Силові навантаження для нарощування м\'язової маси, підвищення сили та витривалості.',
    tip: '3 рази на тиждень із обов\'язковим відпочинком між тренуваннями для росту м\'язів.',
    weeks: [
      { label: 'Тиждень 1–2', desc: '2 силових тренування + 1 TRX' },
      { label: 'Тиждень 3–4', desc: 'Збільшуй навантаження поступово' },
      { label: 'Тиждень 5+', desc: 'Додай кардіо-розминку перед силовими' },
    ],
  },
};

const ALL_PROGRAMS = [
  { name: 'Фітнес', icon: '🏃', cat: 'Загальний' },
  { name: 'Пілатес', icon: '🤸', cat: 'Тонус' },
  { name: 'Йога', icon: '🧘', cat: 'Тонус / Стрес' },
  { name: 'Стретчинг', icon: '🦋', cat: 'Гнучкість' },
  { name: 'TRX', icon: '🔗', cat: 'Сила' },
  { name: 'HIIT', icon: '⚡', cat: 'Схуднення' },
  { name: 'Jump Fitness', icon: '🦘', cat: 'Схуднення / Кардіо' },
  { name: 'Силові', icon: '💪', cat: 'Сила' },
  { name: 'Body Ballet', icon: '🩰', cat: 'Тонус / Поставa' },
  { name: 'Hip-Hop', icon: '🎤', cat: 'Танці' },
  { name: 'Contemporary', icon: '🌊', cat: 'Танці' },
  { name: 'Для вагітних', icon: '🤱', cat: 'Спеціальна' },
];

export default function RecommendPage() {
  const { user } = useAuth();
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  const rec = RECOMMENDATIONS[user?.goal] || RECOMMENDATIONS.lose_weight;

  useEffect(() => {
    setLoading(true);
    classesApi.getAll().then(res => {
      const all = res.data.classes;
      // Фільтруємо за полем category, щоб точно знайти відповідності
      const matched = all.filter(c => rec.categories.includes(c.category));
      setRelated(matched);
    }).catch(err => console.error("Помилка завантаження:", err))
      .finally(() => setLoading(false));
  }, [user?.goal]);

  return (
    <div className={styles.page}>
      <header className={styles.page_header}>
        <h1 className={styles.title}>Рекомендації</h1>
        <p className={styles.sub}>
          Підібрано для цілі: <strong style={{ color: 'var(--brand)' }}>{GOALS_UA[user?.goal] || 'Сила'}</strong>
        </p>
      </header>

      {/* Main recommendation card */}
      <Card style={{ 
        background: '#2a2a2a', 
        borderColor: '#ffffff', 
        padding: '1.75rem',
        marginTop: '-10px' 
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>{rec.icon}</div>
        
        <h2 style={{ 
          fontSize: 24, 
          marginBottom: 8, 
          color: '#ffffff', 
          fontFamily: "'Playfair Display', serif" 
        }}>
          Ціль: {rec.label}
        </h2>
        
        <p style={{ 
          color: '#e0e0e0', 
          marginBottom: 16, 
          lineHeight: 1.6 
        }}>
          {rec.desc}
        </p>
        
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
        
        <div style={{ 
          background: '#1a1a1a', 
          borderRadius: 'var(--radius-sm)', 
          padding: '12px 16px', 
          fontSize: 13, 
          color: 'var(--brand)', 
          fontWeight: '600',
          border: '1px solid var(--brand-dim)'
        }}>
          💡 {rec.tip}
        </div>
      </Card>

      {/* Recommended Plan */}
      <div>
        <h3 style={{ fontSize: 20, marginBottom: 14, fontFamily: "'Playfair Display', serif" }}> Рекомендований план</h3>
        <div className={styles.grid3}>
          {rec.weeks.map((w, i) => (
            <Card key={i}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--brand-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand)', fontWeight: 700, marginBottom: 10 }}>
                {i + 1}
              </div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{w.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>{w.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Related classes */}
      <div>
        <h3 style={{ fontSize: 20, marginBottom: 14, fontFamily: "'Playfair Display', serif" }}>
            Відповідні заняття в ELLIPSE
        </h3>
        {loading
          ? <div className={styles.center}><Spinner /></div>
          : related.length === 0
          ? <EmptyState title="Немає відповідних занять" desc="Перегляньте повний розклад" />
          : (
            <div className={styles.grid3}>
              {related.map(cls => (
                <Card key={cls._id} accent={cls.color}>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{cls.name}</div>
                  {cls.trainer && <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 8 }}>{cls.trainer}</div>}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: 'var(--text2)' }}>{cls.day}</span>
                    <span style={{ color: cls.color || 'var(--brand)', fontWeight: 600 }}>{cls.time}</span>
                  </div>
                </Card>
              ))}
            </div>
          )
        }
      </div>

      {/* All programs */}
      <Card>
        <h3 className={styles.card_title}>Всі програми ELLIPSE</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 10 }}>
          {ALL_PROGRAMS.map(p => (
            <div key={p.name} style={{ background: 'var(--dark3)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 20 }}>{p.icon}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{p.cat}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}