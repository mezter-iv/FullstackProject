import React from 'react';

const Header = () => {
    return (
        <div>
            <div style={styles.logo}>
            STORE<span style={styles.logoAccent}>.</span>
            </div>
            <div style={styles.controls}>
            <input
                style={styles.searchInput}
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
            {categories.map(cat => (
                <button
                key={cat}
                style={styles.categoryBtn(category === cat)}
                onClick={() => setCategory(cat)}
                >
                {cat}
                </button>
            ))}
            </div>
        </div>
    );
}

export default Header;
