export default function LoadingSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <div className="aspect-[4/3] bg-obsidian-900/8 dark:bg-cream-100/8 animate-pulse-soft" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-obsidian-900/8 dark:bg-cream-100/8 rounded-full animate-pulse-soft" />
            <div className="h-3 w-2/3 bg-obsidian-900/8 dark:bg-cream-100/8 rounded-full animate-pulse-soft" />
            <div className="flex justify-between items-center">
              <div className="h-5 w-16 bg-obsidian-900/8 dark:bg-cream-100/8 rounded-full animate-pulse-soft" />
              <div className="h-7 w-16 bg-obsidian-900/8 dark:bg-cream-100/8 rounded-full animate-pulse-soft" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
