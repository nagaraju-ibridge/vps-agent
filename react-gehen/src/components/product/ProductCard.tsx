import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/catalog';
import type { Product } from '../../types/store';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const primaryImg = product.images[0] || '';
  const secondaryImg = product.images[1] || null;

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link to={`/products/${product.handle}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          {primaryImg && (
            <img
              src={primaryImg}
              alt={product.title}
              className="primary"
              loading="lazy"
            />
          )}
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.title} alternate view`}
              className="secondary"
              loading="lazy"
            />
          )}
        </Link>

        {product.badge && <span className="product-card-badge">{product.badge}</span>}

        <button
          type="button"
          className="product-card-quickadd"
          onClick={() => addToCart(product, 1)}
        >
          + Quick Add
        </button>
      </div>

      <div className="product-card-info">
        <Link to={`/products/${product.handle}`} className="product-card-title">
          {product.title}
        </Link>
        <div className="product-card-prices">
          <span className="price-sale">{formatINR(product.price)}</span>
          {product.compareAtPrice && (
            <span className="price-compare">{formatINR(product.compareAtPrice)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
