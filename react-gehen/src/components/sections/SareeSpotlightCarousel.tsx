import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag, Star } from 'lucide-react';
import { allProducts, formatINR } from '../../utils/catalog';
import { useCart } from '../../context/CartContext';

const FINISH_OPTIONS = ['Unstitched', 'Fall & Pico', 'Pre-Pleated'];

const SHADE_OPTIONS = [
  { name: 'Emerald Zari', hex: '#2b3a34' },
  { name: 'Sindoor Red', hex: '#9c2b2e' },
  { name: 'Antique Gold', hex: '#b08d57' },
];

export function SareeSpotlightCarousel() {
  const { addToCart } = useCart();

  const spotlightProducts = useMemo(
    () => allProducts.filter((p) => p.images.length > 0).slice(0, 8),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[0]);
  const [selectedShade, setSelectedShade] = useState(SHADE_OPTIONS[0].name);
  const [isPaused, setIsPaused] = useState(false);

  const total = spotlightProducts.length;

  useEffect(() => {
    if (total < 2 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [total, isPaused]);

  if (total < 3) return null;

  const activeProduct = spotlightProducts[activeIndex];
  const prevOne = spotlightProducts[(activeIndex - 1 + total) % total];
  const prevTwo = spotlightProducts[(activeIndex - 2 + total) % total];

  const discountPct =
    activeProduct.compareAtPrice && activeProduct.compareAtPrice > activeProduct.price
      ? Math.round(((activeProduct.compareAtPrice - activeProduct.price) / activeProduct.compareAtPrice) * 100)
      : null;

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  return (
    <section
      className="spotlight-section"
      aria-label="Featured Saree Spotlight"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="spotlight-grid">
        {/* Left: 3-Tier Depth Stage */}
        <div className="spotlight-stage">
          <button
            type="button"
            className="spotlight-nav-btn prev"
            onClick={handlePrev}
            aria-label="Previous saree"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="spotlight-depth-stack">
            <div className="spotlight-card-far" aria-hidden="true">
              <img src={prevTwo.images[0]} alt="" loading="lazy" />
            </div>

            <div
              className="spotlight-card-mid"
              onClick={handlePrev}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handlePrev()}
              aria-label={`View ${prevOne.title}`}
            >
              <img src={prevOne.images[0]} alt={prevOne.title} loading="lazy" />
            </div>

            <Link to={`/products/${activeProduct.handle}`} className="spotlight-card-active">
              <img key={activeProduct.handle} src={activeProduct.images[0]} alt={activeProduct.title} />
            </Link>
          </div>

          <button
            type="button"
            className="spotlight-nav-btn next"
            onClick={handleNext}
            aria-label="Next saree"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dot Indicators */}
          <div className="spotlight-dots" aria-label="Slide pagination">
            {spotlightProducts.map((p, idx) => (
              <button
                key={p.handle}
                type="button"
                aria-label={`Show ${p.title}`}
                className={`spotlight-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>

        {/* Right: Product Details & Quick Configure */}
        <div className="spotlight-details">
          {activeProduct.images[1] || activeProduct.images[0] ? (
            <img
              key={`${activeProduct.handle}-wm`}
              src={activeProduct.images[1] || activeProduct.images[0]}
              alt=""
              aria-hidden="true"
              className="spotlight-watermark"
            />
          ) : null}

          <div key={activeProduct.handle} className="spotlight-details-inner spotlight-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--gehen-muted)' }}>
                <Star size={14} fill="var(--gehen-gold)" color="var(--gehen-gold)" />
                <strong style={{ color: 'var(--gehen-ink)' }}>4.9</strong>
                <span>(128 Reviews)</span>
              </div>

              <span style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gehen-muted)' }}>
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            <Link to={`/products/${activeProduct.handle}`}>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.65rem, 2.7vw, 2.35rem)',
                  lineHeight: 1.14,
                  fontWeight: 400,
                  margin: '0 0 12px',
                  color: 'var(--gehen-ink)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.02em',
                }}
              >
                {activeProduct.title}
              </h2>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 20, fontWeight: 500, color: 'var(--gehen-sale)' }}>
                {formatINR(activeProduct.price)}
              </span>
              {activeProduct.compareAtPrice && (
                <span style={{ fontSize: 15, color: 'var(--gehen-muted)', textDecoration: 'line-through' }}>
                  {formatINR(activeProduct.compareAtPrice)}
                </span>
              )}
              {discountPct && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    padding: '3px 8px',
                    borderRadius: 999,
                    background: 'rgba(156, 43, 46, 0.1)',
                    color: 'var(--gehen-sale)',
                  }}
                >
                  SAVE {discountPct}%
                </span>
              )}
            </div>

            <div className="spotlight-option-group">
              <p className="spotlight-option-label">Select Drape Finish</p>
              <div className="spotlight-finish-row">
                {FINISH_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`spotlight-finish-btn ${selectedFinish === opt ? 'active' : ''}`}
                    onClick={() => setSelectedFinish(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="spotlight-option-group">
              <p className="spotlight-option-label">Accent Shade: {selectedShade}</p>
              <div className="spotlight-swatch-row">
                {SHADE_OPTIONS.map((shade) => (
                  <button
                    key={shade.name}
                    type="button"
                    aria-label={shade.name}
                    className={`spotlight-swatch-btn ${selectedShade === shade.name ? 'active' : ''}`}
                    onClick={() => setSelectedShade(shade.name)}
                  >
                    <span className="spotlight-swatch-inner" style={{ backgroundColor: shade.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--gehen-muted)', marginTop: 18, marginBottom: 0 }}>
              Handcrafted 5.5m heirloom drape paired with a matching 0.8m unstitched blouse piece — woven for luminous grace across festive and everyday occasions.
            </p>

            <button
              type="button"
              className="spotlight-cta-pill"
              onClick={() => addToCart(activeProduct, 1, `${selectedFinish} · ${selectedShade}`)}
            >
              <span>Add to Bag</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {formatINR(activeProduct.price)}
                <ShoppingBag size={16} />
              </span>
            </button>

            <Link
              to={`/products/${activeProduct.handle}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 14,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--gehen-muted)',
              }}
            >
              View Full Details <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
