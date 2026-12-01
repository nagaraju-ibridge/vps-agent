import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import navigation from '../../data/navigation.json';
import { useUI } from '../../context/UIContext';

export function MobileNavDrawer() {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();

  if (!isMobileMenuOpen) return null;

  return (
    <div className="drawer-backdrop left" onClick={closeMobileMenu} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Menu</h2>
          <button type="button" className="icon-btn" onClick={closeMobileMenu} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {navigation.navItems.map((item) => (
              <li key={item.href} style={{ borderBottom: '1px solid var(--gehen-border)' }}>
                <Link
                  to={item.href}
                  onClick={closeMobileMenu}
                  style={{
                    display: 'block',
                    padding: '14px 4px',
                    fontSize: 13,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
