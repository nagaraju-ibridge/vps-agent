import { Link } from 'react-router-dom';
import { getProductsByHandles } from '../../utils/catalog';
import { ProductCard } from '../product/ProductCard';
import type { FeaturedCollectionSection } from '../../types/store';

export function FeaturedCollections({ section }: { section: FeaturedCollectionSection }) {
  const products = getProductsByHandles(section.productHandles);
  if (!products.length) return null;

  return (
    <section className="section-pad">
      <div className="container">
        <div className="section-header-row">
          <div>
            {section.subheading && <p className="section-subheading">{section.subheading}</p>}
            <h2 className="section-heading">{section.heading || 'Featured Sarees'}</h2>
          </div>
          <Link to={section.viewAllHref === '/' ? '/collections/saree' : section.viewAllHref} className="btn btn-outline">
            View All
          </Link>
        </div>

        <div className="product-grid">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
