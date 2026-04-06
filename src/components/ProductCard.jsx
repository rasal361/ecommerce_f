import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import toast from 'react-hot-toast';

const HeartIcon = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`Added to cart`, {
      icon: '🛍️',
      className: 'toast-custom',
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    toast.success(isWishlisted(product.id) ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: isWishlisted(product.id) ? '💔' : '❤️',
      className: 'toast-custom',
    });
  };

  return (
    <div
      className="card group animate-fade-up"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden rounded-t-2xl bg-cream-100 dark:bg-obsidian-700 aspect-[4/3]">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm ${
              isWishlisted(product.id)
                ? 'bg-red-500 text-white shadow-lg scale-110'
                : 'bg-white/80 dark:bg-obsidian-800/80 text-obsidian-900 dark:text-cream-100 opacity-0 group-hover:opacity-100'
            }`}
          >
            <HeartIcon filled={isWishlisted(product.id)} />
          </button>

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="badge bg-white/80 dark:bg-obsidian-800/80 text-obsidian-900 dark:text-cream-100 backdrop-blur-sm">
              {product.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-body font-medium text-sm text-obsidian-900 dark:text-cream-100 line-clamp-2 leading-snug group-hover:text-obsidian-700 dark:group-hover:text-cream-200 transition-colors">
              {product.title}
            </h3>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <span className="text-amber-400"><StarIcon /></span>
            <span className="font-mono text-xs text-obsidian-900/60 dark:text-cream-100/60">
              {product.rating} ({product.reviews})
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-obsidian-900 dark:text-cream-100">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 active:scale-95 ${
                isInCart(product.id)
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                  : 'bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900 hover:opacity-80'
              }`}
            >
              {isInCart(product.id) ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Added
                </>
              ) : (
                <>
                  <CartIcon />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
