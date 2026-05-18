import React from 'react';

const Main = ({styles, error, category, loading, filtered, hoveredId, setHoveredId}) => {
    return (
        <div>
            {error && <div style={styles.error}> {error} — is the backend running?</div>}

        <div style={styles.sectionTitle}>
          {category === 'All' ? 'All Products' : category}
        </div>

        {loading ? (
          <div style={styles.loading}>LOADING...</div>
        ) : (
          <>
            <div style={styles.count}>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</div>
            {filtered.length === 0 ? (
              <div style={styles.empty}>No products found.</div>
            ) : (
              <div style={styles.grid}>
                {filtered.map(p => (
                  <div
                    key={p.id}
                    style={{
                      ...styles.card,
                      borderColor: hoveredId === p.id ? '#e8ff47' : '#2a2a2e',
                      transform: hoveredId === p.id ? 'translateY(-3px)' : 'none',
                    }}
                    onMouseEnter={() => setHoveredId(p.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div style={styles.cardIcon}>{CATEGORY_ICONS[p.category] || ''}</div>
                    <div style={styles.cardCategory}>{p.category}</div>
                    <div style={styles.cardName}>{p.name}</div>
                    {p.description && (
                      <div style={styles.cardDesc}>{p.description}</div>
                    )}
                    <div style={styles.cardFooter}>
                      <div style={styles.cardPrice}>${Number(p.price).toFixed(2)}</div>
                      <div style={styles.cardStock(p.stock < 50)}>
                        {p.stock < 50 ? `${p.stock} left` : `${p.stock} in stock`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        </div>
    );
}

export default Main;
