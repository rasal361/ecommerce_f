import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const MinusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

export default function Cart() {
  const { cart, removeFromCart, increment, decrement, cartTotal, clearCart } = useCart();

  const handleRemove = (item) => {
    removeFromCart(item.id);
    toast.success(`${item.title} removed`, { icon: '🗑️', className: 'toast-custom' });
  };

  if (cart.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-obsidian-900 dark:text-cream-100 mb-10">Your Cart</h1>
        <EmptyState
          icon="🛒"
          title="Your cart is empty"
          message="Looks like you haven't added anything yet. Discover our curated collection."
          actionLabel="Start shopping"
          actionTo="/"
        />
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 animate-fade-up">
        <h1 className="font-display text-3xl font-bold text-obsidian-900 dark:text-cream-100">
          Your Cart
          <span className="ml-3 font-mono text-lg font-normal text-obsidian-900/40 dark:text-cream-100/40">
            ({cart.length} {cart.length === 1 ? 'item' : 'items'})
          </span>
        </h1>
        <button
          onClick={() => { clearCart(); toast.success('Cart cleared', { className: 'toast-custom' }); }}
          className="btn-ghost text-xs text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, i) => (
            <div
              key={item.id}
              className="card p-4 flex gap-4 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
            >
              <Link to={`/product/${item.id}`} className="flex-shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-cream-100 dark:bg-obsidian-700">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-body font-medium text-sm text-obsidian-900 dark:text-cream-100 line-clamp-2 hover:opacity-70 transition-opacity">
                        {item.title}
                      </h3>
                    </Link>
                    <span className="badge bg-obsidian-900/5 dark:bg-cream-100/5 text-obsidian-900/50 dark:text-cream-100/50 mt-1">
                      {item.category}
                    </span>
                  </div>
                  <button
                    onClick={() => handleRemove(item)}
                    className="flex-shrink-0 text-obsidian-900/30 dark:text-cream-100/30 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
                  >
                    <TrashIcon />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  {/* Qty Controls */}
                  <div className="flex items-center gap-2 bg-obsidian-900/5 dark:bg-cream-100/5 rounded-full p-1">
                    <button
                      onClick={() => decrement(item.id)}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-obsidian-900/10 dark:hover:bg-cream-100/10 transition-colors"
                    >
                      <MinusIcon />
                    </button>
                    <span className="font-mono text-sm w-6 text-center text-obsidian-900 dark:text-cream-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increment(item.id)}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-obsidian-900/10 dark:hover:bg-cream-100/10 transition-colors"
                    >
                      <PlusIcon />
                    </button>
                  </div>

                  <div className="text-right">
                    <div className="font-display font-semibold text-obsidian-900 dark:text-cream-100">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    {item.quantity > 1 && (
                      <div className="font-mono text-xs text-obsidian-900/40 dark:text-cream-100/40">
                        ${item.price.toFixed(2)} each
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="card p-6 sticky top-24">
            <h2 className="font-display text-xl font-semibold text-obsidian-900 dark:text-cream-100 mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-obsidian-900/60 dark:text-cream-100/60 truncate mr-2 flex-1">
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-mono text-obsidian-900 dark:text-cream-100 flex-shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-obsidian-900/10 dark:border-cream-100/10 pt-4 mb-2">
              <div className="flex justify-between text-sm text-obsidian-900/60 dark:text-cream-100/60 mb-2">
                <span>Subtotal</span>
                <span className="font-mono">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-obsidian-900/60 dark:text-cream-100/60 mb-2">
                <span>Shipping</span>
                <span className="font-mono text-green-600 dark:text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-sm text-obsidian-900/60 dark:text-cream-100/60">
                <span>Tax (8%)</span>
                <span className="font-mono">${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-obsidian-900/10 dark:border-cream-100/10 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-display font-semibold text-obsidian-900 dark:text-cream-100">Total</span>
                <span className="font-display text-2xl font-bold text-obsidian-900 dark:text-cream-100">
                  ${(cartTotal * 1.08).toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={() => toast.success('Checkout coming soon!', { icon: '🎉', className: 'toast-custom' })}
              className="btn-primary w-full justify-center py-3 text-base"
            >
              Proceed to Checkout
            </button>

            <Link to="/" className="btn-ghost w-full justify-center mt-3 text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
