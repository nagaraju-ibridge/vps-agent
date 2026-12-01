import { Link } from 'react-router-dom';
import navigation from '../../data/navigation.json';

export function Footer() {
  const policyLinks = navigation.footerColumns[0]?.links || [
    { label: 'Track Order', href: 'https://gehen.ithinklogistics.co.in/' },
    { label: 'Terms of Service', href: '/policies/terms-of-service' },
    { label: 'Shipping Policy', href: '/policies/shipping-policy' },
    { label: 'Refund Policy', href: '/policies/refund-policy' },
    { label: 'Privacy Policy', href: '/policies/privacy-policy' },
    { label: 'Contact', href: '/pages/contact' },
  ];

  const storyText =
    navigation.footerAbout?.text ||
    "At Gehen, we believe every thread tells a story. As a fast-growing DTC startup, we're on a mission to bring hand curated elegance to the modern wardrobe. Rooted in tradition and driven by creativity, our experiences have reached homes across India. And guess what? We're just getting started. And hey — the best part of our story might just include you.";

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-gehen-grid">
          {/* Left: Brand Logo + Instagram */}
          <div className="footer-brand-col">
            <Link to="/" aria-label="Gehen Home" style={{ display: 'inline-block' }}>
              {navigation.logo ? (
                <img
                  src={navigation.logo}
                  alt="Gehen"
                  style={{
                    height: 44,
                    width: 'auto',
                    filter: 'brightness(0) invert(1)',
                    opacity: 0.9,
                  }}
                />
              ) : (
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontStyle: 'italic',
                    fontSize: 36,
                    color: '#e6e2dc',
                  }}
                >
                  gehen
                </span>
              )}
            </Link>

            <div style={{ marginTop: 64 }}>
              <a
                href="https://www.instagram.com/gehen.in/"
                target="_blank"
                rel="noreferrer"
                aria-label="Gehen on Instagram"
                style={{
                  display: 'inline-flex',
                  color: '#e6e2dc',
                  opacity: 0.85,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Center: Brand Story */}
          <div className="footer-story-col">
            <p
              style={{
                margin: 0,
                fontSize: 13.5,
                lineHeight: 1.7,
                color: '#d8dedb',
                maxWidth: 420,
              }}
            >
              {storyText}
            </p>
          </div>

          {/* Right: Our Policies */}
          <div className="footer-policies-col">
            <h3 className="footer-heading" style={{ textTransform: 'none', letterSpacing: '0.02em', fontSize: 13, fontWeight: 600 }}>
              Our Policies
            </h3>
            <ul className="footer-links">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('http') ? (
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom: Seamless Transparent Illustration */}
      <div style={{ width: '100%', marginTop: 28, overflow: 'hidden' }}>
        <img
          src="/assets/images/footer-illustration.png"
          alt="Gehen Women in Sarees"
          loading="lazy"
          style={{
            width: '100%',
            display: 'block',
            height: 'auto',
            objectFit: 'cover',
          }}
        />
      </div>
    </footer>
  );
}
