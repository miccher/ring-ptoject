import { weeklyFormats } from '../../data/weekly';
import { Clock, ArrowRight } from 'lucide-react';

export default function WeeklyCard({ item, layout = 'default', onClick }) {
  const fmt = weeklyFormats.find(f => f.id === item.format);

  if (layout === 'story') {
    return (
      <div
        className="story-card be-card cursor-pointer"
        style={{ minHeight: 360, maxHeight: 420 }}
        onClick={onClick}
      >
        <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0"
             style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(6,14,26,0.98) 100%)' }} />

        <div className="absolute inset-x-0 bottom-0 p-5">
          {fmt && (
            <span className="be-tag mb-3 inline-flex"
                  style={{ background: fmt.color + '18', borderColor: fmt.color + '45', color: fmt.color, fontSize: '0.58rem' }}>
              {fmt.icon} {fmt.label}
            </span>
          )}
          <h3 className="be-headline text-lg text-be-cream leading-tight mb-2">{item.title}</h3>
          <p className="text-xs text-be-text-dim line-clamp-2 mb-3">{item.description}</p>
          <div className="flex items-center gap-2">
            <span className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>{item.author}</span>
            <div className="w-1 h-1 rounded-full bg-be-muted opacity-40" />
            <Clock size={9} style={{ color: '#8A8A8A' }} />
            <span className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>{item.readTime}</span>
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'horizontal') {
    return (
      <div
        className="be-card flex gap-4 p-4 rounded-xl cursor-pointer"
        style={{ background: 'rgba(20,34,53,0.8)', border: '1px solid rgba(196,162,101,0.08)' }}
        onClick={onClick}
      >
        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          {fmt && (
            <div className="flex items-center gap-1 mb-1">
              <span style={{ fontSize: '0.7rem' }}>{fmt.icon}</span>
              <span className="be-label" style={{ color: fmt.color, fontSize: '0.58rem' }}>{fmt.label}</span>
            </div>
          )}
          <h4 className="be-headline text-sm text-be-cream leading-tight line-clamp-2 mb-1">{item.title}</h4>
          <p className="text-xs text-be-muted line-clamp-2 mb-2">{item.description}</p>
          <div className="flex items-center gap-2">
            <span className="be-label text-be-muted" style={{ fontSize: '0.56rem' }}>{item.author}</span>
            <div className="w-1 h-1 rounded-full bg-be-muted opacity-30" />
            <span className="be-label text-be-muted" style={{ fontSize: '0.56rem' }}>{item.readTime}</span>
          </div>
        </div>
      </div>
    );
  }

  // Default card
  return (
    <div
      className="be-card rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}
      onClick={onClick}
    >
      <div className="relative overflow-hidden" style={{ height: 200 }}>
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        <div className="be-img-overlay" />
        {fmt && (
          <div className="absolute top-3 left-3">
            <span className="be-tag"
                  style={{ background: fmt.color + '20', borderColor: fmt.color + '45', color: fmt.color, fontSize: '0.58rem' }}>
              {fmt.icon} {fmt.label}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="be-headline text-lg text-be-cream leading-tight mb-2">{item.title}</h3>
        {item.subtitle && <p className="be-label text-be-muted mb-2" style={{ fontSize: '0.6rem' }}>{item.subtitle}</p>}
        <p className="text-sm text-be-muted leading-relaxed line-clamp-3 mb-4">{item.description}</p>
        <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(196,162,101,0.07)' }}>
          <div className="flex items-center gap-2">
            <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.author}</span>
            <div className="w-1 h-1 rounded-full bg-be-muted opacity-30" />
            <Clock size={9} style={{ color: '#8A8A8A' }} />
            <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.readTime}</span>
          </div>
          <span className="be-label text-be-gold hover:text-be-gold-light transition-colors" style={{ fontSize: '0.6rem' }}>
            Read →
          </span>
        </div>
      </div>
    </div>
  );
}
