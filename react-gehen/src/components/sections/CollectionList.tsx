import { Link } from 'react-router-dom';
import type { CollectionListSection } from '../../types/store';

export function CollectionList({ section }: { section: CollectionListSection }) {
  if (!section.cards.length) return null;

  return (
    <section className="section-pad" style={{ background: 'var(--gehen-surface)' }}>
      <div className="container">
        {section.heading && (
          <div className="section-header-row">
            <h2 className="section-heading">{section.heading}</h2>
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 20,
          }}
        >
          {section.cards.map((card, idx) => (
            <Link
              key={`${card.href}-${idx}`}
              to={card.href}
              style={{
                position: 'relative',
                display: 'block',
                aspectRatio: '3 / 4',
                overflow: 'hidden',
                background: '#e9e4dc',
              }}
            >
              {card.image && (
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                />
              )}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.58), transparent 45%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 22,
                    color: '#fff',
                    letterSpacing: '0.03em',
                  }}
                >
                  {card.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
