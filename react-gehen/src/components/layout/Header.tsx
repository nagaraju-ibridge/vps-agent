import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import navigation from '../../data/navigation.json';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';

export function Header() {
  const { totalCount, openCart } = useCart();
  const { openSearch, openMobileMenu } = useUI();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Open menu"
            onClick={openMobileMenu}
          >
            <Menu size={22} strokeWidth={1.6} />
          </button>

          <nav aria-label="Primary navigation">
            <ul className="header-nav">
              {navigation.navItems.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      `header-nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link to="/" className="header-logo" aria-label="Gehen Home">
          {navigation.logo ? (
            <img src={navigation.logo} alt="Gehen" />
          ) : (
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 28, letterSpacing: '0.16em' }}>
              GEHEN
            </span>
          )}
        </Link>

        <div className="header-actions">
          <nav aria-label="Secondary navigation" className="header-nav">
            {navigation.navItems.slice(6).map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `header-nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="icon-btn"
            aria-label="Search sarees"
            onClick={openSearch}
          >
            <Search size={20} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Open cart"
            onClick={openCart}
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
