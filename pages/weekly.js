import { useState } from 'react';
import BELayout from '../components/BELayout';
import WeeklyCard from '../components/weekly/WeeklyCard';
import { weeklyContent, weeklyFormats, getFeaturedWeekly, getTrendingWeekly } from '../data/weekly';
import { Clock, ArrowLeft, Star, X } from 'lucide-react';

export default function WeeklyPage() {
  const [activeFormat, setActiveFormat] = useState('all');
  const [openItem, setOpenItem] = useState(null);
  const featured = getFeaturedWeekly();
  const trending = getTrendingWeekly();

  const filtered = activeFormat === 'all'
    ? weeklyContent
    : weeklyContent.filter(w => w.format === activeFormat);

  if (openItem) {
    return (
      <BELayout>
        <ArticleView item={openItem} onBack={() => setOpenItem(null)} />
      </BELayout>
    );
  }

  return (
    <BELayout>
      {/* Hero header */}
      <div className="relative pt-24 pb-16 px-5 lg:px-10" style={{ background: '#060E1A' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#C4A265' }} />
            <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>Weekly Content Engine</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <div>
              <h1 className="be-display text-5xl md:text-6xl text-be-cream mb-4">
                This Week
                <br />
                <span className="be-text-gold italic" style={{ fontStyle: 'italic' }}>in Tel Aviv</span>
              </h1>
              <p className="text-base text-be-muted leading-relaxed max-w-lg" style={{ fontWeight: 300 }}>
                Fresh every Monday. Hidden gems, weekend guides, chef recommendations, sunset spots,
                and everything worth knowing about the city — delivered in formats you&apos;ll actually read.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 lg:justify-end">
              {[
                { num: weeklyContent.length, label: 'Articles this week' },
                { num: weeklyFormats.length, label: 'Content formats' },
                { num: trending.length,      label: 'Trending now' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="be-display text-3xl text-be-gold mb-1">{s.num}</div>
                  <div className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-12">

        {/* Format filter pills */}
        <div className="scroll-x flex gap-2 pb-1 mb-10">
          <button
            onClick={() => setActiveFormat('all')}
            className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all"
            style={{
              background: activeFormat === 'all' ? 'rgba(196,162,101,0.15)' : 'rgba(255,255,255,0.04)',
              border: activeFormat === 'all' ? '1px solid rgba(196,162,101,0.4)' : '1px solid rgba(196,162,101,0.1)',
              color: activeFormat === 'all' ? '#C4A265' : 'rgba(245,240,232,0.5)',
              fontFamily: 'Inter', letterSpacing: '0.1em', textTransform: 'uppercase',
            }}
          >
            All
          </button>
          {weeklyFormats.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFormat(f.id)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full text-xs transition-all"
              style={{
                background: activeFormat === f.id ? f.color + '18' : 'rgba(255,255,255,0.03)',
                border: activeFormat === f.id ? `1px solid ${f.color}50` : '1px solid rgba(196,162,101,0.08)',
                color: activeFormat === f.id ? f.color : 'rgba(245,240,232,0.45)',
                fontFamily: 'Inter', letterSpacing: '0.08em', textTransform: 'uppercase',
                fontWeight: 600, fontSize: '0.62rem', whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: '0.8rem' }}>{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>

        {/* Featured this week - story row */}
        {activeFormat === 'all' && featured.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <Star size={13} style={{ color: '#C4A265' }} fill="#C4A265" />
              <span className="be-label text-be-cream" style={{ fontSize: '0.65rem' }}>Editor&apos;s Picks</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featured.map(item => (
                <div key={item.id} className="relative rounded-2xl overflow-hidden be-card cursor-pointer" style={{ height: 360 }}
                     onClick={() => setOpenItem(item)}>
                  <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0"
                       style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(6,14,26,0.97) 100%)' }} />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    {weeklyFormats.find(f => f.id === item.format) && (() => {
                      const fmt = weeklyFormats.find(f => f.id === item.format);
                      return (
                        <span className="be-tag mb-3 inline-flex"
                              style={{ background: fmt.color + '18', borderColor: fmt.color + '45', color: fmt.color, fontSize: '0.58rem' }}>
                          {fmt.icon} {fmt.label}
                        </span>
                      );
                    })()}
                    <h3 className="be-display text-2xl text-be-cream mb-2">{item.title}</h3>
                    <p className="text-sm text-be-text-dim line-clamp-2 mb-3">{item.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.author}</span>
                      <div className="w-1 h-1 rounded-full bg-be-muted opacity-40" />
                      <Clock size={9} style={{ color: '#8A8A8A' }} />
                      <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.readTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="be-divider-full mb-10" />

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(item => (
            <WeeklyCard
              key={item.id}
              item={item}
              layout="default"
              onClick={() => setOpenItem(item)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-3xl mb-4">📰</p>
            <p className="text-be-muted">No content in this format yet.</p>
          </div>
        )}
      </div>
    </BELayout>
  );
}

function ArticleView({ item, onBack }) {
  const fmt = weeklyFormats.find(f => f.id === item.format);

  return (
    <div className="max-w-3xl mx-auto px-5 py-24">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 transition-colors"
        style={{ color: '#8A8A8A', fontFamily: 'Inter', fontSize: '0.8rem' }}
        onMouseEnter={e => e.currentTarget.style.color = '#C4A265'}
        onMouseLeave={e => e.currentTarget.style.color = '#8A8A8A'}
      >
        <ArrowLeft size={14} />
        Back to Weekly
      </button>

      {/* Format tag */}
      {fmt && (
        <span className="be-tag mb-5 inline-flex"
              style={{ background: fmt.color + '18', borderColor: fmt.color + '45', color: fmt.color, fontSize: '0.62rem' }}>
          {fmt.icon} {fmt.label}
        </span>
      )}

      {/* Hero image */}
      <div className="rounded-2xl overflow-hidden mb-8" style={{ height: 400 }}>
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>

      {/* Subtitle + date */}
      {item.subtitle && (
        <div className="be-label text-be-muted mb-2" style={{ fontSize: '0.65rem' }}>{item.subtitle}</div>
      )}

      {/* Headline */}
      <h1 className="be-display text-4xl md:text-5xl text-be-cream mb-6">{item.title}</h1>

      {/* Byline */}
      <div className="flex items-center gap-4 mb-8 pb-8" style={{ borderBottom: '1px solid rgba(196,162,101,0.1)' }}>
        <div className="w-9 h-9 rounded-full overflow-hidden"
             style={{ background: 'rgba(196,162,101,0.1)', border: '1px solid rgba(196,162,101,0.2)' }}>
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-xs text-be-gold">BE</span>
          </div>
        </div>
        <div>
          <div className="text-sm text-be-cream" style={{ fontFamily: 'Inter' }}>{item.author}</div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.publishDate}</span>
            <div className="w-1 h-1 rounded-full bg-be-muted opacity-40" />
            <Clock size={10} style={{ color: '#8A8A8A' }} />
            <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{item.readTime}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="prose" style={{ color: 'rgba(245,240,232,0.75)', fontFamily: 'Inter, sans-serif', fontSize: '1rem', lineHeight: 1.8, fontWeight: 300 }}>
        <p style={{ marginBottom: '1.5em', fontSize: '1.1rem', color: 'rgba(245,240,232,0.85)' }}>{item.description}</p>
        {item.longDescription && item.longDescription.split('\n\n').map((para, i) => (
          <p key={i} style={{ marginBottom: '1.5em' }}>{para}</p>
        ))}
        {/* Weekend items */}
        {item.items && (
          <div className="space-y-4 my-8">
            {item.items.map((it, i) => (
              <div key={i} className="p-5 rounded-xl"
                   style={{ background: 'rgba(196,162,101,0.06)', border: '1px solid rgba(196,162,101,0.12)' }}>
                <div className="flex items-start gap-3">
                  <div className="be-display text-2xl text-be-gold" style={{ lineHeight: 1 }}>{i + 1}</div>
                  <div>
                    <div className="be-headline text-lg text-be-cream mb-1">{it.title}</div>
                    <div className="be-label text-be-gold mb-2" style={{ fontSize: '0.6rem' }}>{it.time}</div>
                    <p style={{ color: 'rgba(245,240,232,0.65)', fontSize: '0.9rem', lineHeight: 1.6 }}>{it.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BE Recommendation footer */}
      <div className="mt-10 p-5 rounded-2xl"
           style={{ background: 'rgba(196,162,101,0.07)', border: '1px solid rgba(196,162,101,0.2)' }}>
        <div className="flex items-center gap-2 mb-2">
          <Star size={13} style={{ color: '#C4A265' }} fill="#C4A265" />
          <span className="be-label text-be-gold" style={{ fontSize: '0.65rem' }}>BE Editorial</span>
        </div>
        <p className="text-sm text-be-text-dim italic">
          This content is part of the BE Boulevard Map weekly guide — curated specifically for Boulevard residents.
        </p>
      </div>
    </div>
  );
}
