import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Shop' },
    { to: '/cart', label: 'Cart', count: cartCount },
    { to: '/wishlist', label: 'Wishlist', count: wishlistCount },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-cream-50/80 dark:bg-obsidian-900/80 backdrop-blur-xl border-b border-obsidian-900/8 dark:border-cream-100/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-obsidian-900 dark:bg-cream-100 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-cream-50 dark:text-obsidian-900 font-display font-bold text-sm">S</span>
            </div>
            <span className="font-display text-xl font-semibold text-obsidian-900 dark:text-cream-100 hidden sm:block">
              ShopWave
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, count }) => (
              <Link
                key={to}
                to={to}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive(to)
                    ? 'bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900'
                    : 'text-obsidian-900/70 dark:text-cream-100/70 hover:text-obsidian-900 dark:hover:text-cream-100 hover:bg-obsidian-900/5 dark:hover:bg-cream-100/5'
                }`}
              >
                {label}
                {count > 0 && (
                  <span className={`inline-flex items-center justify-center w-4 h-4 text-xs rounded-full font-mono ${
                    isActive(to)
                      ? 'bg-cream-200/30 text-cream-50 dark:text-obsidian-900'
                      : 'bg-obsidian-900/10 dark:bg-cream-100/10 text-obsidian-900 dark:text-cream-100'
                  }`}>
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn-ghost p-2 rounded-full"
              aria-label="Toggle theme"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Cart & Wishlist Icons (mobile) */}
            <div className="flex md:hidden items-center gap-1">
              <Link to="/cart" className="relative btn-ghost p-2 rounded-full">
                <CartIcon />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900 text-xs rounded-full flex items-center justify-center font-mono">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>
              <Link to="/wishlist" className="relative btn-ghost p-2 rounded-full">
                <HeartIcon />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900 text-xs rounded-full flex items-center justify-center font-mono">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setMobileOpen(v => !v)}
                className="btn-ghost p-2 rounded-full"
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-obsidian-900/8 dark:border-cream-100/8 bg-cream-50 dark:bg-obsidian-900 animate-fade-in">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map(({ to, label, count }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive(to)
                    ? 'bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900'
                    : 'text-obsidian-900/70 dark:text-cream-100/70 hover:bg-obsidian-900/5 dark:hover:bg-cream-100/5'
                }`}
              >
                {label}
                {count > 0 && (
                  <span className="badge bg-obsidian-900/10 dark:bg-cream-100/10">
                    {count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
