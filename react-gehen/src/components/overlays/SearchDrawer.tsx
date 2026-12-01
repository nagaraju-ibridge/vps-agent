import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { allProducts, formatINR } from '../../utils/catalog';

export function SearchDrawer() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 8);
    return allProducts.filter((p) => p.title.toLowerCase().includes(q) || p.handle.includes(q)).slice(0, 12);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={closeSearch} role="dialog" aria-modal="true" aria-label="Search">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Search Sarees</h2>
          <button type="button" className="icon-btn" onClick={closeSearch} aria-label="Close search">
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--gehen-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, border: '1px solid var(--gehen-border)', padding: '8px 12px' }}>
            <Search size={18} style={{ color: 'var(--gehen-muted)' }} />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Maheshwari, Banarasi, Pattu, Tissue..."
              style={{ border: 'none', outline: 'none', width: '100%', fontSize: 14 }}
            />
          </div>
        </div>

        <div className="drawer-body">
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gehen-muted)', marginTop: 0 }}>
            {query.trim() ? `${results.length} matching sarees` : 'Popular Sarees'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {results.map((product) => (
              <Link
                key={product.handle}
                to={`/products/${product.handle}`}
                onClick={closeSearch}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  paddingBottom: 12,
                  borderBottom: '1px solid var(--gehen-border)',
                }}
              >
                <img
                  src={product.images[0] || ''}
                  alt={product.title}
                  style={{ width: 56, height: 74, objectFit: 'cover', background: 'var(--gehen-surface)' }}
                />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{product.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--gehen-sale)' }}>{formatINR(product.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
