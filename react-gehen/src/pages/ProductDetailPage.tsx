import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { allProducts, formatINR, getProductByHandle } from '../utils/catalog';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/product/ProductCard';

const BLOUSE_OPTIONS = [
  'Standard (5.5m Saree + 0.8m Unstitched Blouse)',
  'With Fall & Pico Finish',
];

export function ProductDetailPage() {
  const { handle = '' } = useParams<{ handle: string }>();
  const { addToCart } = useCart();

  const product = useMemo(() => getProductByHandle(handle) || allProducts[0], [handle]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState(BLOUSE_OPTIONS[0]);

  const related = useMemo(
    () => allProducts.filter((p) => p.handle !== product?.handle).slice(0, 4),
    [product]
  );

  if (!product) {
    return (
      <div className="container section-pad" style={{ textAlign: 'center' }}>
        <h1 className="section-heading">Product Not Found</h1>
        <Link to="/collections/saree" className="btn">
          Browse All Sarees
        </Link>
      </div>
    );
  }

  const activeImg = product.images[selectedImage] || product.images[0] || '';

  return (
    <div className="container section-pad">
      <nav aria-label="Breadcrumb" style={{ fontSize: 12, color: 'var(--gehen-muted)', marginBottom: 24 }}>
        <Link to="/">Home</Link> / <Link to="/collections/saree">Sarees</Link> / <span>{product.title}</span>
      </nav>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 40,
          alignItems: 'start',
        }}
      >
        <div>
          <div style={{ aspectRatio: '3 / 4', background: 'var(--gehen-surface)', overflow: 'hidden', marginBottom: 12 }}>
            {activeImg && (
              <img
                src={activeImg}
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>
          {product.images.length > 1 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    padding: 0,
                    border: selectedImage === idx ? '2px solid var(--gehen-ink)' : '1px solid var(--gehen-border)',
                    width: 72,
                    height: 92,
                    overflow: 'hidden',
                    background: 'var(--gehen-surface)',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="section-subheading">Gehen Handloom</p>
          <h1 className="section-heading" style={{ marginBottom: 12 }}>{product.title}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span className="price-sale" style={{ fontSize: 20 }}>{formatINR(product.price)}</span>
            {product.compareAtPrice && (
              <span className="price-compare" style={{ fontSize: 16 }}>
                {formatINR(product.compareAtPrice)}
              </span>
            )}
            <span style={{ fontSize: 12, color: 'var(--gehen-muted)' }}>(Inclusive of all taxes)</span>
          </div>

          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 8 }}>
              Draping &amp; Finish
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {BLOUSE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setVariant(opt)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 14px',
                    border: variant === opt ? '1px solid var(--gehen-ink)' : '1px solid var(--gehen-border)',
                    background: variant === opt ? 'var(--gehen-surface)' : '#fff',
                    fontSize: 13,
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 24 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--gehen-border)' }}>
              <button
                type="button"
                className="icon-btn"
                style={{ padding: '10px 14px' }}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span style={{ padding: '0 12px', fontSize: 14 }}>{quantity}</span>
              <button
                type="button"
                className="icon-btn"
                style={{ padding: '10px 14px' }}
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-accent"
              style={{ flex: 1 }}
              onClick={() => addToCart(product, quantity, variant)}
            >
              Add to Bag
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--gehen-border)', paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <Truck size={18} strokeWidth={1.5} />
              <span>Free insured shipping across India. Dispatched within 24–48 hours.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <ShieldCheck size={18} strokeWidth={1.5} />
              <span>100% authentic weave with Gehen quality assurance.</span>
            </div>
          </div>

          <details open style={{ borderTop: '1px solid var(--gehen-border)', marginTop: 20, paddingTop: 14 }}>
            <summary style={{ fontWeight: 500, cursor: 'pointer', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Fabric &amp; Care Instructions
            </summary>
            <p style={{ fontSize: 13, color: 'var(--gehen-muted)', marginTop: 10 }}>
              Dry clean recommended for first wash to preserve zari sheen and natural weave luster. Store folded in a breathable muslin cloth away from direct sunlight.
            </p>
          </details>
        </div>
      </div>

      <section style={{ marginTop: 64 }}>
        <h2 className="section-heading" style={{ marginBottom: 24 }}>You May Also Like</h2>
        <div className="product-grid">
          {related.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
