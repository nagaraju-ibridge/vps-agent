import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/catalog';

export function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  if (checkedOut) {
    return (
      <div className="container section-pad" style={{ textAlign: 'center', maxWidth: 600 }}>
        <h1 className="section-heading">Order Placed Successfully</h1>
        <p style={{ color: 'var(--gehen-muted)', marginBottom: 24 }}>
          Thank you for shopping with Gehen. Your handcrafted sarees will be dispatched shortly.
        </p>
        <Link to="/collections/saree" className="btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container section-pad">
      <h1 className="section-heading" style={{ marginBottom: 24 }}>Shopping Bag</h1>

      {items.length === 0 ? (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <p style={{ color: 'var(--gehen-muted)', marginBottom: 20 }}>Your bag is currently empty.</p>
          <Link to="/collections/saree" className="btn">
            Explore All Sarees
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 36,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {items.map((item) => (
              <div
                key={`${item.product.handle}-${item.variant}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 1fr auto',
                  gap: 16,
                  paddingBottom: 16,
                  borderBottom: '1px solid var(--gehen-border)',
                  alignItems: 'center',
                }}
              >
                <img
                  src={item.product.images[0] || ''}
                  alt={item.product.title}
                  style={{ width: 90, height: 118, objectFit: 'cover', background: 'var(--gehen-surface)' }}
                />
                <div>
                  <Link to={`/products/${item.product.handle}`} style={{ fontWeight: 500, fontSize: 14 }}>
                    {item.product.title}
                  </Link>
                  <p style={{ fontSize: 12, color: 'var(--gehen-muted)', margin: '4px 0 8px' }}>{item.variant}</p>
                  <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--gehen-border)' }}>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ padding: '4px 10px' }}
                      onClick={() => updateQuantity(item.product.handle, item.variant, item.quantity - 1)}
                    >
                      <Minus size={13} />
                    </button>
                    <span style={{ padding: '0 8px', fontSize: 13 }}>{item.quantity}</span>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ padding: '4px 10px' }}
                      onClick={() => updateQuantity(item.product.handle, item.variant, item.quantity + 1)}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 500, marginBottom: 8 }}>{formatINR(item.product.price * item.quantity)}</div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => removeItem(item.product.handle, item.variant)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--gehen-surface)', padding: 24, border: '1px solid var(--gehen-border)' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, marginTop: 0 }}>Order Summary</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18, color: 'var(--gehen-muted)' }}>
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: 14,
                borderTop: '1px solid var(--gehen-border)',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              <span>Total</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <button
              type="button"
              className="btn btn-accent"
              style={{ width: '100%' }}
              onClick={() => {
                clearCart();
                setCheckedOut(true);
              }}
            >
              Complete Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
