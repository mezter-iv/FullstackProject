import React, { useEffect, useState } from 'react';
import Header from './Components/Header';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const styles = {
  app: {
    minHeight: '100vh',
    background: '#0e0e0f',
    color: '#f0f0f0',
    fontFamily: "'DM Sans', sans-serif",
  },
  header: {
    padding: '32px 48px 24px',
    borderBottom: '1px solid #2a2a2e',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
  },
  logo: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 28,
    fontWeight: 800,
    letterSpacing: '-0.5px',
  },
  logoAccent: { color: '#e8ff47' },
  controls: {
    display: 'flex',
    gap: 12,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  searchInput: {
    background: '#18181b',
    border: '1px solid #2a2a2e',
    borderRadius: 8,
    padding: '8px 16px',
    color: '#f0f0f0',
    fontSize: 14,
    outline: 'none',
    width: 220,
  },
  categoryBtn: (active) => ({
    padding: '7px 16px',
    borderRadius: 99,
    border: '1px solid',
    borderColor: active ? '#e8ff47' : '#2a2a2e',
    background: active ? '#e8ff47' : 'transparent',
    color: active ? '#0e0e0f' : '#888',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s',
  }),
  main: {
    padding: '40px 48px',
  },
  sectionTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 3,
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: 24,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: 20,
  },
  card: {
    background: '#18181b',
    border: '1px solid #2a2a2e',
    borderRadius: 12,
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    transition: 'border-color 0.2s, transform 0.2s',
    cursor: 'pointer',
    position: 'relative',
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  cardCategory: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: '#888',
  },
  cardName: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 17,
    fontWeight: 700,
    lineHeight: 1.3,
  },
  cardDesc: {
    fontSize: 13,
    color: '#888',
    lineHeight: 1.5,
    flex: 1,
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  cardPrice: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 22,
    fontWeight: 800,
    color: '#e8ff47',
  },
  cardStock: (low) => ({
    fontSize: 12,
    fontWeight: 600,
    color: low ? '#ff6b35' : '#4ade80',
    background: low ? '#ff6b3520' : '#4ade8020',
    padding: '3px 10px',
    borderRadius: 99,
  }),
  empty: {
    textAlign: 'center',
    padding: '80px 0',
    color: '#444',
    fontSize: 15,
  },
  loading: {
    textAlign: 'center',
    padding: '80px 0',
    color: '#555',
    fontFamily: "'Syne', sans-serif",
    fontSize: 18,
    letterSpacing: 2,
  },
  error: {
    background: '#ff6b3520',
    border: '1px solid #ff6b35',
    color: '#ff6b35',
    borderRadius: 8,
    padding: '12px 20px',
    marginBottom: 24,
    fontSize: 14,
  },
  count: {
    fontSize: 13,
    color: '#555',
    marginBottom: 20,
  },
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    const url = category !== 'All'
      ? `${API}/products?category=${encodeURIComponent(category)}`
      : `${API}/products`;

    setLoading(true);
    fetch(url)
      .then(r => { if (!r.ok) throw new Error('Failed to fetch'); return r.json(); })
      .then(data => { setProducts(data); setError(null); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  const categories = ['All', 'Electronics', 'Clothing', 'Kitchen', 'Sports'];

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <Header />
      </header>

      <main style={styles.main}>
        <Main
          styles={styles}
          error={error}
          category={category}
          loading={loading}
          filtered={filtered}
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
        />
      </main>
    </div>
  );
}