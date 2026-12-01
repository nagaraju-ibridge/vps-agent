import { Link, useParams } from 'react-router-dom';

const PAGE_COPY: Record<string, { title: string; body: string[] }> = {
  'about-us': {
    title: 'Our Story',
    body: [
      'Gehen was founded with a singular purpose: to bring authentic, heirloom-quality Indian handloom sarees directly from master weaving clusters to modern wardrobes.',
      'From the delicate zari borders of Maheshwar to the rich brocades of Banaras and luminous tissue silks, every drape in our collection is curated for timeless elegance.',
    ],
  },
  contact: {
    title: 'Contact Gehen',
    body: [
      'Need styling assistance or help with an existing order? Our concierge team is available Monday through Saturday, 10:00 AM to 7:00 PM IST.',
      'Reach out to us at care@gehen.in or track your shipment directly via our logistics partner.',
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    body: [
      'By accessing and placing an order with Gehen, you agree to our terms governing product availability, pricing in Indian Rupees (INR), and standard dispatch timelines.',
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    body: [
      'We respect your privacy and protect your personal information. Order details are used solely to fulfill deliveries and provide customer support.',
    ],
  },
  'refund-policy': {
    title: 'Returns & Exchanges',
    body: [
      'We offer a hassle-free 7-day return and exchange window for unworn sarees with original tags and packaging intact.',
    ],
  },
  'shipping-policy': {
    title: 'Shipping Policy',
    body: [
      'All domestic orders across India qualify for complimentary insured shipping. Orders are typically dispatched within 24 to 48 hours.',
    ],
  },
};

export function StaticPage() {
  const { slug = 'about-us' } = useParams<{ slug: string }>();
  const entry = PAGE_COPY[slug] || {
    title: slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()),
    body: ['Information for this section is curated by the House of Gehen.'],
  };

  return (
    <div className="container section-pad" style={{ maxWidth: 760 }}>
      <nav aria-label="Breadcrumb" style={{ fontSize: 12, color: 'var(--gehen-muted)', marginBottom: 16 }}>
        <Link to="/">Home</Link> / <span>{entry.title}</span>
      </nav>
      <h1 className="section-heading" style={{ marginBottom: 20 }}>{entry.title}</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 15, color: 'var(--gehen-muted)' }}>
        {entry.body.map((para, idx) => (
          <p key={idx} style={{ margin: 0 }}>{para}</p>
        ))}
      </div>
    </div>
  );
}
