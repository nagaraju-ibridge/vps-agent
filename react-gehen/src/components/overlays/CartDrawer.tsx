import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/catalog';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    subtotal,
    totalCount,
    orderNote,
    closeCart,
    updateQuantity,
    removeItem,
    setOrderNote,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={closeCart} role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Your Bag ({totalCount})</h2>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            background: '#faf8f5',
            padding: '10px 24px',
            fontSize: 12,
            borderBottom: '1px solid var(--gehen-border)',
            color: 'var(--gehen-accent)',
          }}
        >
          {totalCount >= 2
            ? 'Festive Offer Unlocked: Buy 1 Get 1 eligible!'
            : `Add ${2 - totalCount} more saree${2 - totalCount === 1 ? '' : 's'} to avail the Festive Buy 1 Get 1 Offer.`}
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <ShoppingBag size={40} strokeWidth={1.2} style={{ margin: '0 auto 12px', color: 'var(--gehen-muted)' }} />
              <p style={{ color: 'var(--gehen-muted)', marginBottom: 20 }}>Your shopping bag is currently empty.</p>
              <Link to="/collections/saree" className="btn" onClick={closeCart}>
                Explore Sarees
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {items.map((item) => (
                <div
                  key={`${item.product.handle}-${item.variant}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '76px 1fr',
                    gap: 14,
                    paddingBottom: 16,
                    borderBottom: '1px solid var(--gehen-border)',
                  }}
                >
                  <Link to={`/products/${item.product.handle}`} onClick={closeCart}>
                    <img
                      src={item.product.images[0] || '/assets/images/placeholder.jpg'}
                      alt={item.product.title}
                      style={{ width: 76, height: 100, objectFit: 'cover', background: 'var(--gehen-surface)' }}
                    />
                  </Link>

                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <Link
                          to={`/products/${item.product.handle}`}
                          onClick={closeCart}
                          style={{ fontSize: 13, fontWeight: 500 }}
                        >
                          {item.product.title}
                        </Link>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => removeItem(item.product.handle, item.variant)}
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p style={{ fontSize: 11, color: 'var(--gehen-muted)', margin: '2px 0 6px' }}>{item.variant}</p>
                      <p style={{ fontSize: 13, margin: 0 }}>{formatINR(item.product.price)}</p>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        border: '1px solid var(--gehen-border)',
                        width: 'fit-content',
                        marginTop: 8,
                      }}
                    >
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ padding: '4px 10px' }}
                        onClick={() => updateQuantity(item.product.handle, item.variant, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span style={{ fontSize: 12, padding: '0 8px' }}>{item.quantity}</span>
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ padding: '4px 10px' }}
                        onClick={() => updateQuantity(item.product.handle, item.variant, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div>
                <label htmlFor="cart-note" style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
                  Order Note / Gift Message
                </label>
                <textarea
                  id="cart-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Add delivery instructions or gift note..."
                  style={{
                    width: '100%',
                    padding: 10,
                    border: '1px solid var(--gehen-border)',
                    fontFamily: 'inherit',
                    fontSize: 13,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
              <span>Subtotal</span>
              <strong>{formatINR(subtotal)}</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Link to="/cart" className="btn btn-accent" style={{ width: '100%' }} onClick={closeCart}>
                Proceed to Checkout
              </Link>
              <button type="button" className="btn btn-outline" style={{ width: '100%' }} onClick={closeCart}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
