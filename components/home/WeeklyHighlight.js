import Link from 'next/link';
import { weeklyContent, weeklyFormats } from '../../data/weekly';
import { ArrowRight, Clock } from 'lucide-react';

export default function WeeklyHighlight() {
  const featured = weeklyContent.filter(w => w.featured);
  const allItems = weeklyContent.slice(0, 5);

  return (
    <section className="py-20 lg:py-28" style={{ background: '#060E1A' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#C4A265' }} />
              <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>Weekly Content</span>
            </div>
            <h2 className="be-display text-4xl md:text-5xl text-be-cream">
              This Week
              <br />
              <span className="be-text-gold">in Tel Aviv</span>
            </h2>
          </div>
          <Link href="/weekly" className="hidden md:flex items-center gap-2 text-sm text-be-muted hover:text-be-gold transition-colors no-underline">
            All weekly content
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Story-style horizontal scroll + featured */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* Featured card — large */}
          {featured[0] && (
            <div className="lg:col-span-3">
              <FeaturedWeeklyCard item={featured[0]} />
            </div>
          )}

          {/* Stack of smaller cards */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {allItems.filter(w => !w.featured).slice(0, 3).map(item => (
              <SmallWeeklyCard key={item.id} item={item} />
            ))}
            <Link href="/weekly" className="be-btn-outline text-center justify-center mt-1">
              All Weekly Content
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Format pills */}
        <div className="mt-10 scroll-x flex gap-2 pb-1">
          {weeklyFormats.slice(0, 8).map(f => (
            <Link
              key={f.id}
              href={`/weekly?format=${f.id}`}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full no-underline transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(196,162,101,0.12)' }}
            >
              <span style={{ fontSize: '0.7rem' }}>{f.icon}</span>
              <span className="be-label text-be-muted" style={{ fontSize: '0.58rem', whiteSpace: 'nowrap' }}>{f.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedWeeklyCard({ item }) {
  const fmt = weeklyFormats.find(f => f.id === item.format);
  return (
    <div className="relative rounded-2xl overflow-hidden be-card h-full" style={{ minHeight: 420 }}>
      <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(6,14,26,0.97) 100%)' }} />

      <div className="relative z-10 p-7 flex flex-col justify-end h-full" style={{ minHeight: 420 }}>
        <div className="mt-auto">
          {fmt && (
            <span className="be-tag mb-3 inline-flex" style={{ background: fmt.color + '18', borderColor: fmt.color + '40', color: fmt.color }}>
              {fmt.icon} {fmt.label}
            </span>
          )}
          <h3 className="be-display text-2xl md:text-3xl text-be-cream mb-3 leading-tight">{item.title}</h3>
          <p className="text-sm text-be-text-dim leading-relaxed mb-5 max-w-md line-clamp-3">{item.description}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.author}</span>
              <div className="w-1 h-1 rounded-full bg-be-muted opacity-40" />
              <div className="flex items-center gap-1">
                <Clock size={10} style={{ color: '#8A8A8A' }} />
                <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.readTime}</span>
              </div>
            </div>
            <Link href={`/weekly`} className="be-btn-primary" style={{ padding: '9px 18px', fontSize: '0.62rem' }}>
              Read
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function SmallWeeklyCard({ item }) {
  const fmt = weeklyFormats.find(f => f.id === item.format);
  return (
    <div
      className="be-card flex gap-4 p-4 rounded-xl cursor-pointer"
      style={{ background: 'rgba(20,34,53,0.7)', border: '1px solid rgba(196,162,101,0.08)' }}
    >
      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>
      <div className="min-w-0">
        {fmt && (
          <span className="text-xs mb-1 block" style={{ color: fmt.color }}>
            {fmt.icon} {fmt.label}
          </span>
        )}
        <h4 className="be-headline text-sm text-be-cream leading-tight line-clamp-2">{item.title}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="be-label text-be-muted" style={{ fontSize: '0.56rem' }}>{item.author}</span>
          <span className="be-label text-be-muted" style={{ fontSize: '0.56rem', opacity: 0.4 }}>·</span>
          <span className="be-label text-be-muted" style={{ fontSize: '0.56rem' }}>{item.readTime}</span>
        </div>
      </div>
    </div>
  );
}
