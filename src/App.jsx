import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';

function AppContent() {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-obsidian-900 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
      <footer className="border-t border-obsidian-900/8 dark:border-cream-100/8 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-obsidian-900 dark:bg-cream-100 rounded-md flex items-center justify-center">
              <span className="text-cream-50 dark:text-obsidian-900 font-display font-bold text-xs">S</span>
            </div>
            <span className="font-display text-sm font-semibold text-obsidian-900 dark:text-cream-100">ShopWave</span>
          </div>
          <p className="font-body text-xs text-obsidian-900/40 dark:text-cream-100/40">
            © 2026 ShopWave. Crafted with care.
          </p>
          <p className="font-mono text-xs text-obsidian-900/30 dark:text-cream-100/30">
            React · Vite · Tailwind
          </p>
        </div>
      </footer>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2500,
          style: {
            background: 'var(--toast-bg, #0d0d0d)',
            color: 'var(--toast-color, #faf7f0)',
            border: '1px solid rgba(255,255,255,0.08)',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <AppContent />
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
