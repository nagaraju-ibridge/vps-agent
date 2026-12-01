import { Link } from 'react-router-dom';
import { Award, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import homepageData from '../../data/homepage.json';
import type { HomepageData } from '../../types/store';
import { getProductsByHandles } from '../../utils/catalog';
import { ProductCard } from '../product/ProductCard';

const data = homepageData as HomepageData;

export function MediaGridSection() {
  if (!data.mediaGridItems.length) return null;
  return (
    <section className="section-pad">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          {data.mediaGridItems.map((item, idx) => (
            <Link
              key={idx}
              to={item.href || '/collections/saree'}
              style={{
                position: 'relative',
                display: 'block',
                aspectRatio: '4 / 5',
                overflow: 'hidden',
                background: 'var(--gehen-surface)',
              }}
            >
              <img
                src={item.image}
                alt={item.title || `Gehen Editorial ${idx + 1}`}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {item.title && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.52), transparent 50%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 20,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: '#fff' }}>
                    {item.title}
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ImageWithTextOverlaySection() {
  const sec = data.imageWithTextOverlay;
  if (!sec || !sec.desktopImage) return null;
  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      <img
        src={sec.desktopImage}
        alt={sec.heading || 'Gehen Heritage'}
        loading="lazy"
        style={{ width: '100%', height: 'min(65vh, 540px)', objectFit: 'cover' }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.34)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#fff',
          padding: 24,
        }}
      >
        <div style={{ maxWidth: 640 }}>
          {sec.subheading && (
            <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>
              {sec.subheading}
            </p>
          )}
          {sec.heading && (
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 400, margin: '0 0 12px' }}>
              {sec.heading}
            </h2>
          )}
          {sec.text && <p style={{ fontSize: 15, marginBottom: 22 }}>{sec.text}</p>}
          {sec.ctaLabel && (
            <Link
              to={sec.ctaHref || '/collections/saree'}
              className="btn"
              style={{ background: '#fff', color: '#1c1b1b', borderColor: '#fff' }}
            >
              {sec.ctaLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function LogoListSection() {
  if (!data.logoList.length) return null;
  return (
    <section className="section-pad" style={{ borderTop: '1px solid var(--gehen-border)', borderBottom: '1px solid var(--gehen-border)' }}>
      <div className="container">
        <p className="section-subheading" style={{ textAlign: 'center', marginBottom: 24 }}>
          Crafted With Heritage
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px 48px',
          }}
        >
          {data.logoList.map((logo, idx) => (
            <img
              key={idx}
              src={logo.image}
              alt={logo.alt}
              loading="lazy"
              style={{ height: 48, width: 'auto', objectFit: 'contain', opacity: 0.85 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShopTheLookSection() {
  const stl = data.shopTheLook;
  if (!stl) return null;
  const products = getProductsByHandles(stl.productHandles);
  if (!stl.lookImage && !products.length) return null;

  return (
    <section className="section-pad" style={{ background: 'var(--gehen-surface)' }}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-subheading">Curated Styling</p>
            <h2 className="section-heading">{stl.heading || 'Look of this Week'}</h2>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 32,
            alignItems: 'center',
          }}
        >
          {stl.lookImage && (
            <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', background: '#e9e4dc' }}>
              <img
                src={stl.lookImage}
                alt={stl.heading}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 20,
            }}
          >
            {products.slice(0, 2).map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TextWithIconsSection() {
  const icons = [Truck, ShieldCheck, Award, RefreshCw];
  const items = data.textWithIcons.length
    ? data.textWithIcons
    : [
        { heading: 'Free Pan-India Shipping', text: 'Complimentary insured delivery on all orders' },
        { heading: 'Authentic Handloom', text: 'Directly sourced from master weavers' },
        { heading: 'Secure Payments', text: 'UPI, Cards, NetBanking & COD available' },
        { heading: 'Easy Returns', text: 'Hassle-free 7-day return & exchange' },
      ];

  return (
    <section style={{ borderTop: '1px solid var(--gehen-border)', padding: '36px 0', background: '#fff' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
            textAlign: 'center',
          }}
        >
          {items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <Icon size={24} strokeWidth={1.4} style={{ color: 'var(--gehen-accent)' }} />
                <div style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}>
                  {item.heading}
                </div>
                {item.text && (
                  <p style={{ fontSize: 12, color: 'var(--gehen-muted)', margin: 0 }}>{item.text}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FooterBannerSection() {
  const fb = data.footerBanner;
  if (!fb || !fb.image) return null;

  return (
    <section style={{ background: 'var(--gehen-surface)', padding: '48px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 32,
            alignItems: 'center',
          }}
        >
          <img
            src={fb.image}
            alt={fb.heading || 'Gehen Story'}
            loading="lazy"
            style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }}
          />
          <div>
            <p className="section-subheading">The House of Gehen</p>
            <h2 className="section-heading">{fb.heading || 'Timeless Indian Weaves'}</h2>
            {fb.text && <p style={{ color: 'var(--gehen-muted)', marginBottom: 20 }}>{fb.text}</p>}
            <Link to={fb.ctaHref || '/collections/saree'} className="btn">
              {fb.ctaLabel || 'Explore Collections'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
