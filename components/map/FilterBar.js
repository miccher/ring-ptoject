import { CATEGORIES } from '../../data/places';

export default function FilterBar({ active, onChange, count }) {
  return (
    <div className="flex items-center gap-2 scroll-x pb-1">
      {CATEGORIES.map(cat => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full transition-all duration-200 text-xs font-medium"
            style={{
              background: isActive ? cat.color + '20' : 'rgba(255,255,255,0.04)',
              border: isActive ? `1px solid ${cat.color}60` : '1px solid rgba(196,162,101,0.12)',
              color: isActive ? cat.color : 'rgba(245,240,232,0.55)',
              boxShadow: isActive ? `0 0 12px ${cat.color}25` : 'none',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.08em',
              fontSize: '0.65rem',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            <span style={{ fontSize: '0.75rem' }}>{cat.emoji}</span>
            {cat.label}
            {isActive && count !== undefined && (
              <span className="ml-1 text-xs" style={{ opacity: 0.7, fontWeight: 400 }}>({count})</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
