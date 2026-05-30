import { useState } from 'react';
import BELayout from '../components/BELayout';
import CreatorCard from '../components/creators/CreatorCard';
import { creators, getFeaturedCreators } from '../data/creators';
import { places, getPlaceById } from '../data/places';
import { MapPin, ArrowRight, ArrowLeft, Star } from 'lucide-react';
import IgIcon from '../components/IgIcon';

const CATEGORIES = ['all', 'food', 'photography', 'wellness', 'music', 'fashion', 'architecture'];

export default function CreatorsPage() {
  const [activeCreator, setActiveCreator] = useState(null);
  const [catFilter, setCatFilter] = useState('all');

  const filtered = catFilter === 'all' ? creators : creators.filter(c => c.category === catFilter);

  if (activeCreator) {
    return (
      <BELayout>
        <CreatorDetailView creator={activeCreator} onBack={() => setActiveCreator(null)} />
      </BELayout>
    );
  }

  return (
    <BELayout>
      {/* Header */}
      <div className="pt-24 pb-12 px-5 lg:px-10" style={{ background: '#060E1A' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span style={{ color: '#C4A265' }}>✦</span>
            <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>Creator Collaborations</span>
          </div>
          <h1 className="be-display text-5xl md:text-6xl text-be-cream mb-4">
            Tel Aviv
            <br />
            <span className="be-text-gold italic" style={{ fontStyle: 'italic' }}>Through Their Eyes</span>
          </h1>
          <p className="text-base text-be-muted max-w-xl leading-relaxed" style={{ fontWeight: 300 }}>
            Local tastemakers, urban photographers, chefs, DJs, and cultural guides — each with their own
            routes through the city. This is Tel Aviv filtered through the people who live it.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-10">

        {/* Category filter */}
        <div className="scroll-x flex gap-2 pb-1 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className="flex-shrink-0 px-4 py-2 rounded-full transition-all"
              style={{
                background: catFilter === cat ? 'rgba(196,162,101,0.15)' : 'rgba(255,255,255,0.04)',
                border: catFilter === cat ? '1px solid rgba(196,162,101,0.4)' : '1px solid rgba(196,162,101,0.08)',
                color: catFilter === cat ? '#C4A265' : 'rgba(245,240,232,0.5)',
                fontFamily: 'Inter', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured creators - large cards */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <Star size={12} style={{ color: '#C4A265' }} fill="#C4A265" />
            <span className="be-label text-be-cream" style={{ fontSize: '0.65rem' }}>Featured This Season</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filtered.filter(c => c.featured).map(c => (
              <CreatorCard key={c.id} creator={c} expanded onClick={() => setActiveCreator(c)} />
            ))}
          </div>
        </div>

        {/* All creators */}
        {filtered.filter(c => !c.featured).length > 0 && (
          <>
            <div className="be-divider-full mb-8" />
            <div className="mb-5">
              <span className="be-label text-be-muted" style={{ fontSize: '0.65rem', opacity: 0.6 }}>More Creators</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.filter(c => !c.featured).map(c => (
                <CreatorCard key={c.id} creator={c} onClick={() => setActiveCreator(c)} />
              ))}
            </div>
          </>
        )}

        {/* Become a creator CTA */}
        <div className="mt-16 p-8 rounded-2xl text-center"
             style={{ background: 'rgba(196,162,101,0.06)', border: '1px solid rgba(196,162,101,0.15)' }}>
          <div className="be-display text-3xl text-be-cream mb-3">
            Your Tel Aviv. <span className="be-text-gold">Your Route.</span>
          </div>
          <p className="text-sm text-be-muted max-w-md mx-auto mb-6">
            Are you a local tastemaker, photographer, chef, or cultural guide? We&apos;re building the
            BE creator community. Your perspective belongs on the map.
          </p>
          <button className="be-btn-primary">
            Become a Creator
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </BELayout>
  );
}

function CreatorDetailView({ creator, onBack }) {
  const routePlaces = creator.route
    ? creator.route.stops.map(id => getPlaceById(id)).filter(Boolean)
    : [];

  return (
    <div className="max-w-4xl mx-auto px-5 py-24">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 transition-colors"
        style={{ color: '#8A8A8A', fontFamily: 'Inter', fontSize: '0.8rem' }}
        onMouseEnter={e => e.currentTarget.style.color = '#C4A265'}
        onMouseLeave={e => e.currentTarget.style.color = '#8A8A8A'}
      >
        <ArrowLeft size={14} />
        All Creators
      </button>

      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="md:col-span-1">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4">
            <img src={creator.image} alt={creator.name} className="w-full h-full object-cover" />
          </div>
          <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.65rem' }}>{creator.category}</div>
          <h1 className="be-headline text-3xl text-be-cream mb-1">{creator.name}</h1>
          <p className="text-sm text-be-muted mb-4">{creator.title}</p>
          {creator.instagram && (
            <a href="#" className="flex items-center gap-2 text-sm text-be-muted hover:text-be-gold transition-colors">
              <IgIcon size={14} />
              {creator.instagram}
            </a>
          )}
        </div>

        <div className="md:col-span-2">
          <blockquote className="be-headline text-2xl text-be-cream italic mb-6 leading-snug"
                      style={{ fontStyle: 'italic', fontWeight: 300 }}>
            {creator.quote}
          </blockquote>
          <p className="text-base text-be-muted leading-relaxed mb-6">{creator.bio}</p>

          {/* Collaboration */}
          <div className="p-5 rounded-xl"
               style={{ background: 'rgba(196,162,101,0.07)', border: '1px solid rgba(196,162,101,0.15)' }}>
            <div className="be-label text-be-gold mb-2" style={{ fontSize: '0.62rem' }}>✦ Featured Collaboration</div>
            <div className="be-headline text-xl text-be-cream mb-2">{creator.collaboration}</div>
            <p className="text-sm text-be-muted">{creator.collaborationDesc}</p>
          </div>
        </div>
      </div>

      {/* Route */}
      {creator.route && routePlaces.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <MapPin size={14} style={{ color: '#C4A265' }} />
            <h2 className="be-headline text-2xl text-be-cream">{creator.route.name}</h2>
          </div>
          <div className="be-label text-be-muted mb-6" style={{ fontSize: '0.65rem' }}>
            {creator.route.stops.length} stops · {creator.route.duration}
          </div>
          <p className="text-sm text-be-muted leading-relaxed mb-6">{creator.route.description}</p>

          <div className="space-y-4">
            {routePlaces.map((place, i) => (
              <div key={place.id} className="flex gap-4 p-4 rounded-xl"
                   style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.07)' }}>
                <div className="be-display text-3xl text-be-gold w-8 text-center flex-shrink-0" style={{ lineHeight: 1 }}>
                  {i + 1}
                </div>
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="be-label text-be-muted mb-0.5" style={{ fontSize: '0.58rem' }}>{place.neighborhood}</div>
                  <div className="be-headline text-lg text-be-cream leading-tight">{place.name}</div>
                  <p className="text-xs text-be-muted mt-0.5 line-clamp-2">{place.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Secret list */}
      {creator.secretList && creator.secretList.length > 0 && (
        <div className="p-6 rounded-2xl"
             style={{ background: 'rgba(77,150,255,0.05)', border: '1px solid rgba(77,150,255,0.12)' }}>
          <div className="be-label mb-4" style={{ color: '#4D96FF', fontSize: '0.65rem' }}>
            💎 {creator.name.split(' ')[0]}&apos;s Personal Secrets
          </div>
          <div className="space-y-3">
            {creator.secretList.map((secret, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="be-display text-lg text-be-gold flex-shrink-0" style={{ lineHeight: 1 }}>—</div>
                <p className="text-sm text-be-muted italic">{secret}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
