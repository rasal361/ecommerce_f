import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

const StarIcon = ({ filled = true }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [imgLoaded, setImgLoaded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="font-display text-2xl font-bold text-obsidian-900 dark:text-cream-100 mb-2">Product not found</h2>
        <Link to="/" className="btn-primary mt-4">Back to shop</Link>
      </div>
    );
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Added to cart', { icon: '🛍️', className: 'toast-custom' });
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast.success(
      isWishlisted(product.id) ? 'Removed from wishlist' : 'Saved to wishlist',
      { icon: isWishlisted(product.id) ? '💔' : '❤️', className: 'toast-custom' }
    );
  };

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.rating));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-obsidian-900/50 dark:text-cream-100/50 mb-8 animate-fade-in">
        <Link to="/" className="hover:text-obsidian-900 dark:hover:text-cream-100 transition-colors">Shop</Link>
        <span>/</span>
        <Link to={`/?category=${product.category}`} className="hover:text-obsidian-900 dark:hover:text-cream-100 transition-colors">{product.category}</Link>
        <span>/</span>
        <span className="text-obsidian-900 dark:text-cream-100 truncate max-w-[200px]">{product.title}</span>
      </nav>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
        {/* Image */}
        <div className="animate-fade-up" style={{ animationFillMode: 'both' }}>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-cream-100 dark:bg-obsidian-700">
            {!imgLoaded && (
              <div className="absolute inset-0 animate-pulse-soft bg-obsidian-900/5 dark:bg-cream-100/5" />
            )}
            <img
              src={product.image}
              alt={product.title}
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
            <div className="absolute top-4 left-4">
              <span className="badge bg-white/80 dark:bg-obsidian-800/80 text-obsidian-900 dark:text-cream-100 backdrop-blur-sm">
                {product.category}
              </span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <div className="flex-1">
            <p className="font-mono text-xs uppercase tracking-widest text-obsidian-900/40 dark:text-cream-100/40 mb-2">
              {product.category}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-obsidian-900 dark:text-cream-100 mb-4 leading-tight">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5 text-amber-400">
                {stars.map((filled, i) => <StarIcon key={i} filled={filled} />)}
              </div>
              <span className="font-mono text-sm text-obsidian-900/60 dark:text-cream-100/60">
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            <div className="font-display text-3xl font-semibold text-obsidian-900 dark:text-cream-100 mb-6">
              ${product.price.toFixed(2)}
            </div>

            <p className="font-body text-sm leading-relaxed text-obsidian-900/70 dark:text-cream-100/70 mb-6">
              {product.description}
            </p>

            {/* Tags */}
            {product.tags && (
              <div className="flex flex-wrap gap-2 mb-8">
                {product.tags.map(tag => (
                  <span key={tag} className="badge bg-obsidian-900/5 dark:bg-cream-100/5 text-obsidian-900/60 dark:text-cream-100/60">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              className={`flex-1 btn-primary justify-center py-3 text-base ${isInCart(product.id) ? 'opacity-70' : ''}`}
            >
              {isInCart(product.id) ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  In Cart — Add More
                </>
              ) : 'Add to Cart'}
            </button>
            <button
              onClick={handleWishlist}
              className={`flex-1 sm:flex-none btn-outline py-3 px-6 justify-center ${
                isWishlisted(product.id) ? 'border-red-400 text-red-500 dark:border-red-400 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500' : ''
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                fill={isWishlisted(product.id) ? 'currentColor' : 'none'}
                stroke="currentColor" strokeWidth={2}>
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
              {isWishlisted(product.id) ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-semibold text-obsidian-900 dark:text-cream-100">
              More in {product.category}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
