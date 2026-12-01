export function ScrollingContent({ items }: { items: string[] }) {
  const list = items.length ? items : ['Handwoven Heritage', 'Pure Maheshwari & Banarasi', 'Pan-India Free Shipping'];
  const doubled = [...list, ...list, ...list, ...list];

  return (
    <div className="marquee-strip" aria-label="Brand Highlights">
      <div className="marquee-track">
        {doubled.map((text, idx) => (
          <span key={idx} className="marquee-item">
            {text} ·
          </span>
        ))}
      </div>
    </div>
  );
}
