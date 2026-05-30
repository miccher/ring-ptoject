import Link from 'next/link';
import { getFeaturedCreators } from '../../data/creators';
import { ArrowRight, MapPin } from 'lucide-react';
import IgIcon from '../IgIcon';
import { useState } from 'react';

export default function FeaturedCreator() {
  const creators = getFeaturedCreators();
  const [active, setActive] = useState(0);
  const creator = creators[active];

  if (!creator) return null;

  return (
    <section className="py-20 lg:py-28" style={{ background: '#0D1B2A' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-sm">✦</span>
              <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>Creator Guides</span>
            </div>
            <h2 className="be-display text-4xl md:text-5xl text-be-cream">
              Tel Aviv
              <br />
              <span className="be-text-gold">Through Their Eyes</span>
            </h2>
          </div>
          <Link href="/creators" className="hidden md:flex items-center gap-2 text-sm text-be-muted hover:text-be-gold transition-colors no-underline">
            All creators
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Creator selector — left */}
          <div className="lg:col-span-2">
            <div className="space-y-2 mb-8">
              {creators.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActive(i)}
                  className="w-full flex items-center gap-4 p-3 rounded-xl text-left transition-all duration-300"
                  style={{
                    background: active === i ? 'rgba(196,162,101,0.1)' : 'rgba(255,255,255,0.03)',
                    border: active === i ? '1px solid rgba(196,162,101,0.3)' : '1px solid rgba(255,255,255,0.04)',
                  }}
                >
                  <img src={c.image} alt={c.name}
                       className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                       style={{ border: active === i ? '2px solid #C4A265' : '2px solid transparent' }} />
                  <div>
                    <div className="text-sm font-medium text-be-cream">{c.name}</div>
                    <div className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>{c.title}</div>
                  </div>
                  {active === i && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#C4A265' }} />
                  )}
                </button>
              ))}
            </div>

            <Link href="/creators" className="be-btn-outline w-full justify-center">
              All Creator Guides
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Active creator — right */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden" style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.1)' }}>

              {/* Creator header */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.5) saturate(0.8)' }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(20,34,53,0.95) 100%)' }} />

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>{creator.category}</div>
                    <h3 className="be-headline text-2xl text-be-cream">{creator.name}</h3>
                    <p className="text-xs text-be-text-dim">{creator.title}</p>
                  </div>
                  <div className="text-right">
                    <div className="be-display text-xl text-be-gold">{creator.followers}</div>
                    <div className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>followers</div>
                  </div>
                </div>
              </div>

              {/* Creator details */}
              <div className="p-6">
                <blockquote className="be-headline text-lg text-be-cream italic leading-snug mb-5" style={{ fontWeight: 300, fontStyle: 'italic' }}>
                  {creator.quote}
                </blockquote>

                <p className="text-sm text-be-muted leading-relaxed mb-5">{creator.bio}</p>

                {/* Collaboration */}
                <div className="p-4 rounded-xl mb-5"
                     style={{ background: 'rgba(196,162,101,0.06)', border: '1px solid rgba(196,162,101,0.12)' }}>
                  <div className="be-label text-be-gold mb-2" style={{ fontSize: '0.6rem' }}>
                    ✦ Featured Collaboration
                  </div>
                  <div className="be-headline text-base text-be-cream mb-1">{creator.collaboration}</div>
                  <p className="text-xs text-be-muted">{creator.collaborationDesc}</p>
                </div>

                {/* Route */}
                {creator.route && (
                  <div className="flex items-center gap-3 mb-5 flex-wrap">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} style={{ color: '#C4A265' }} />
                      <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>
                        {creator.route.stops.length} stops · {creator.route.duration}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {creator.route.stops.slice(0, 3).map(s => (
                        <div key={s} className="w-5 h-5 rounded-full overflow-hidden"
                             style={{ border: '1px solid rgba(196,162,101,0.3)' }}>
                          <img src={`https://picsum.photos/seed/${s}/50/50`} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {creator.instagram && (
                      <a href="#" className="flex items-center gap-1.5 text-xs text-be-muted hover:text-be-gold transition-colors">
                        <IgIcon size={12} />
                        {creator.instagram}
                      </a>
                    )}
                  </div>
                  <Link href="/creators" className="be-btn-primary" style={{ padding: '9px 18px', fontSize: '0.62rem' }}>
                    See Route
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
