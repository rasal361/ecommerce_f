import { Link } from 'react-router-dom';

export default function EmptyState({ icon, title, message, actionLabel, actionTo }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-display text-xl font-semibold text-obsidian-900 dark:text-cream-100 mb-2">
        {title}
      </h3>
      <p className="font-body text-sm text-obsidian-900/50 dark:text-cream-100/50 max-w-xs mb-6">
        {message}
      </p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
