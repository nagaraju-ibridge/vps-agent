import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  '/assets/images/20-07-25_Festive73013111346.jpg',
  '/assets/images/Kota_Cotton4126.png',
  '/assets/images/06-07-25_Flow_Campaign7302099ebef.jpg',
  '/assets/images/Template-01_3_2fbf3478-3c54-4f86-9fff-8eed9b1ac9551300.jpg',
  '/assets/images/A7301572aa91.jpg',
  '/assets/images/Banarasia302.png',
  '/assets/images/24-11-24_Editorial73001548a6e.jpg',
  '/assets/images/Cotton_Silkebb1.jpg',
];

const loopedGallery = [...gallery, ...gallery];

function CurveBar({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`identity-curve-bar ${flip ? 'bottom' : 'top'}`}
    >
      <path d="M0,0 L100,0 L100,11 Q50,-8 0,11 Z" fill="var(--gehen-bg)" />
    </svg>
  );
}

export function IdentityShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.identity-reveal',
        { opacity: 0, y: 50, rotateX: -40, transformPerspective: 1000 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="identity-section">
      <div className="identity-reveal identity-header">
        <h2 className="identity-title">
          Express Your Identity
          <br />
          With Our Timeless Weaves
        </h2>
        <p className="identity-subtitle">
          Showcase your true self with a collection built on heritage silhouettes
          and honest craft — drapes that speak before you do.
        </p>
      </div>

      <div className="identity-reveal identity-marquee-wrap">
        <CurveBar />
        <div className="identity-marquee-track">
          {loopedGallery.map((src, i) => (
            <div key={`${src}-${i}`} className="identity-slide">
              <img src={src} alt="Gehen Saree Craftsmanship" draggable={false} loading="lazy" />
            </div>
          ))}
        </div>
        <CurveBar flip />
      </div>

      <div className="identity-reveal identity-footer-bar">
        <div className="identity-reviews">
          <div className="identity-swatches">
            {['#9c2b2e', '#2b3a34', '#b08d57'].map((hex, i) => (
              <span
                key={hex}
                className="identity-swatch"
                style={{ backgroundColor: hex, zIndex: 3 - i }}
              />
            ))}
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: 'var(--gehen-ink)' }}>
              50K+ Customers
            </p>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--gehen-muted)' }}>
              Consistent and satisfied
            </p>
          </div>
        </div>

        <Link to="/collections/saree" className="identity-explore-link">
          EXPLORE MORE
        </Link>

        <a href="#elegantly-yours" className="identity-scroll-badge" aria-label="Scroll down to collections">
          <svg viewBox="0 0 100 100" className="identity-scroll-ring">
            <path
              id="scrollCirclePath"
              d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              fill="none"
            />
            <text fontSize="7.2" letterSpacing="1.5" fill="currentColor">
              <textPath href="#scrollCirclePath" startOffset="0%">
                SCROLL DOWN • SCROLL DOWN •
              </textPath>
            </text>
          </svg>
          <span className="identity-scroll-dot">
            <ArrowDown size={13} />
          </span>
        </a>
      </div>
    </section>
  );
}
