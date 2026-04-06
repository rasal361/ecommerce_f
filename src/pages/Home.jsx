import { useState, useMemo, useEffect } from 'react';
import products, { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import LoadingSkeleton from '../components/LoadingSkeleton';

const SortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'name-asc', label: 'Name: A → Z' },
  { value: 'rating', label: 'Top Rated' },
];

const ChevronIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

export default function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some(t => t.includes(q))
      );
    }
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    switch (sort) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'name-asc': return result.sort((a, b) => a.title.localeCompare(b.title));
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      default: return result;
    }
  }, [search, selectedCategory, sort]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero */}
      <div className="mb-10 animate-fade-up">
        <p className="font-mono text-xs uppercase tracking-widest text-obsidian-900/40 dark:text-cream-100/40 mb-2">
          New Collection
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-obsidian-900 dark:text-cream-100 leading-tight">
          Curated for
          <em className="not-italic text-obsidian-900/30 dark:text-cream-100/30"> those who </em>
          <br className="hidden sm:block"/>care about quality.
        </h1>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8 animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
        <SearchBar value={search} onChange={setSearch} />

        {/* Sort */}
        <div className="relative">
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="input-field appearance-none pr-8 cursor-pointer min-w-[170px]"
          >
            {SortOptions.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-obsidian-900/40 dark:text-cream-100/40">
            <ChevronIcon />
          </span>
        </div>
      </div>

      {/* Category Pills */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 mb-8 scrollbar-hide animate-fade-up"
        style={{ animationDelay: '150ms', animationFillMode: 'both' }}
      >
        {['All', ...categories].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-obsidian-900 dark:bg-cream-100 text-cream-50 dark:text-obsidian-900'
                : 'bg-white dark:bg-obsidian-800 text-obsidian-900/70 dark:text-cream-100/70 border border-obsidian-900/10 dark:border-cream-100/10 hover:border-obsidian-900/30 dark:hover:border-cream-100/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Count */}
      {!loading && (
        <p className="font-mono text-xs text-obsidian-900/40 dark:text-cream-100/40 mb-6 animate-fade-in">
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          {search && ` matching "${search}"`}
        </p>
      )}

      {/* Grid */}
      {loading ? (
        <LoadingSkeleton count={8} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No products found"
          message="Try adjusting your search or filter to find what you're looking for."
          actionLabel="Clear filters"
          actionTo="/"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
