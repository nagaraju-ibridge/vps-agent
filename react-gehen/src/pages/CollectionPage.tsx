import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { allCollections, getProductsForCollection } from '../utils/catalog';
import { ProductCard } from '../components/product/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title-asc';

export function CollectionPage() {
  const { handle = 'saree' } = useParams<{ handle: string }>();
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(20000);

  const collection = useMemo(
    () =>
      allCollections.find((c) => c.handle === handle) || {
        handle,
        title: handle.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()),
        image: null,
        description: 'Explore authentic handcrafted sarees from the House of Gehen.',
      },
    [handle]
  );

  const rawProducts = useMemo(() => getProductsForCollection(handle), [handle]);

  const filteredProducts = useMemo(() => {
    const list = rawProducts.filter((p) => p.price <= maxPrice);
    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'title-asc':
        return [...list].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return list;
    }
  }, [rawProducts, sortBy, maxPrice]);

  return (
    <div>
      {collection.image && (
        <div style={{ position: 'relative', maxHeight: 340, overflow: 'hidden' }}>
          <img
            src={collection.image}
            alt={collection.title}
            style={{ width: '100%', height: 340, objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              textAlign: 'center',
              padding: 24,
            }}
          >
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 400, margin: 0 }}>
              {collection.title}
            </h1>
          </div>
        </div>
      )}

      <div className="container section-pad">
        {!collection.image && (
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: 12, color: 'var(--gehen-muted)', marginBottom: 8 }}>
              <Link to="/">Home</Link> / <span>{collection.title}</span>
            </nav>
            <h1 className="section-heading">{collection.title}</h1>
            {collection.description && (
              <p style={{ maxWidth: 640, margin: '8px auto 0', color: 'var(--gehen-muted)' }}>
                {collection.description}
              </p>
            )}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            padding: '14px 0',
            marginBottom: 24,
            borderTop: '1px solid var(--gehen-border)',
            borderBottom: '1px solid var(--gehen-border)',
          }}
        >
          <span style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gehen-muted)' }}>
            {filteredProducts.length} Products
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
              <span>Max Price: Rs. {maxPrice.toLocaleString('en-IN')}</span>
              <input
                type="range"
                min={1000}
                max={20000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </label>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              style={{
                padding: '8px 12px',
                border: '1px solid var(--gehen-border)',
                background: '#fff',
                fontSize: 12,
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title-asc">Alphabetically: A–Z</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 16px' }}>
            <p style={{ color: 'var(--gehen-muted)', marginBottom: 16 }}>
              No sarees match the selected price filter.
            </p>
            <button type="button" className="btn btn-outline" onClick={() => setMaxPrice(20000)}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
