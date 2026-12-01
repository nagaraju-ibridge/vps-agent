import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SlideItem } from '../../types/store';

export function HeroSlideshow({ slides }: { slides: SlideItem[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    const timer = setInterval(() => emblaApi.scrollNext(), 5500);
    return () => {
      clearInterval(timer);
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  if (!slides.length) return null;

  return (
    <section aria-label="Hero Slideshow" style={{ position: 'relative', overflow: 'hidden', background: '#f5f2ed' }}>
      <div ref={emblaRef} style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex' }}>
          {slides.map((slide, idx) => (
            <div key={idx} style={{ flex: '0 0 100%', position: 'relative' }}>
              <Link to={slide.ctaHref || '/collections/saree'} style={{ display: 'block' }}>
                <img
                  src={slide.desktopImage || ''}
                  alt={slide.heading || `Gehen Collection Slide ${idx + 1}`}
                  style={{
                    width: '100%',
                    height: 'min(78vh, 680px)',
                    objectFit: 'cover',
                  }}
                />
              </Link>

              {(slide.heading || slide.subheading) && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    padding: '48px 24px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.45), transparent 55%)',
                    color: '#fff',
                    textAlign: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  {slide.subheading && (
                    <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 8px' }}>
                      {slide.subheading}
                    </p>
                  )}
                  {slide.heading && (
                    <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', margin: '0 0 18px', fontWeight: 400 }}>
                      {slide.heading}
                    </h1>
                  )}
                  <Link
                    to={slide.ctaHref || '/collections/saree'}
                    className="btn"
                    style={{ pointerEvents: 'auto', background: '#fff', color: '#1c1b1b', borderColor: '#fff' }}
                  >
                    {slide.ctaLabel || 'Shop Now'}
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={scrollPrev}
            style={{
              position: 'absolute',
              left: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.6)',
              background: 'rgba(255,255,255,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={scrollNext}
            style={{
              position: 'absolute',
              right: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.6)',
              background: 'rgba(255,255,255,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={18} />
          </button>

          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 8,
            }}
          >
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => emblaApi?.scrollTo(idx)}
                style={{
                  width: selectedIndex === idx ? 24 : 8,
                  height: 8,
                  borderRadius: 999,
                  border: 'none',
                  background: selectedIndex === idx ? '#fff' : 'rgba(255,255,255,0.5)',
                  transition: 'all 0.2s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
