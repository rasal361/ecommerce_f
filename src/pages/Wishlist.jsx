import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const handleMoveToCart = (item) => {
    addToCart(item);
    toast.success('Moved to cart', { icon: '🛍️', className: 'toast-custom' });
  };

  const handleRemove = (item) => {
    removeFromWishlist(item.id);
    toast.success('Removed from wishlist', { icon: '💔', className: 'toast-custom' });
  };

  if (wishlist.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-obsidian-900 dark:text-cream-100 mb-10">Wishlist</h1>
        <EmptyState
          icon="❤️"
          title="Your wishlist is empty"
          message="Save items you love and come back to them anytime."
          actionLabel="Explore products"
          actionTo="/"
        />
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 animate-fade-up">
        <h1 className="font-display text-3xl font-bold text-obsidian-900 dark:text-cream-100">
          Wishlist
          <span className="ml-3 font-mono text-lg font-normal text-obsidian-900/40 dark:text-cream-100/40">
            ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
          </span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((item, i) => (
          <div
            key={item.id}
            className="card group overflow-hidden animate-fade-up"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
          >
            {/* Image */}
            <Link to={`/product/${item.id}`} className="block relative overflow-hidden aspect-[4/3] bg-cream-100 dark:bg-obsidian-700">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3 left-3">
                <span className="badge bg-white/80 dark:bg-obsidian-800/80 text-obsidian-900 dark:text-cream-100 backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
            </Link>

            {/* Content */}
            <div className="p-4">
              <Link to={`/product/${item.id}`}>
                <h3 className="font-body font-medium text-sm text-obsidian-900 dark:text-cream-100 line-clamp-2 leading-snug hover:opacity-70 transition-opacity mb-1">
                  {item.title}
                </h3>
              </Link>

              <div className="flex items-center gap-1 mb-3">
                <span className="text-amber-400"><StarIcon /></span>
                <span className="font-mono text-xs text-obsidian-900/50 dark:text-cream-100/50">
                  {item.rating} ({item.reviews})
                </span>
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-lg font-semibold text-obsidian-900 dark:text-cream-100">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleMoveToCart(item)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-all duration-200 active:scale-95 ${
                    isInCart(item.id)
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900 hover:opacity-80'
                  }`}
                >
                  {isInCart(item.id) ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      In Cart
                    </>
                  ) : (
                    <>
                      <CartIcon />
                      Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleRemove(item)}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-obsidian-900/30 dark:text-cream-100/30 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
