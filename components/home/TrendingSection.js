import Link from 'next/link';
import { getTrendingPlaces } from '../../data/places';
import { TrendingUp, ArrowRight, Star } from 'lucide-react';

const PRICE = ['', '₪', '₪₪', '₪₪₪', '₪₪₪₪'];
const CATEGORY_COLORS = {
  restaurant: '#F4845F', bar: '#9B5DE5', wellness: '#2CC990',
  outdoor: '#3B97D3', architecture: '#C4A265', art: '#E34C67',
  hidden: '#4D96FF', shops: '#8D5B4C', work: '#6C757D',
  family: '#7ED957', date: '#E63946', morning: '#FFB703', weekend: '#219EBC',
};

export default function TrendingSection() {
  const places = getTrendingPlaces().slice(0, 6);

  return (
    <section className="py-20 lg:py-28" style={{ background: '#0D1B2A' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp size={14} style={{ color: '#C4A265' }} />
              <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>Trending Now</span>
            </div>
            <h2 className="be-display text-4xl md:text-5xl text-be-cream">
              What the City<br />
              <span className="be-text-gold">Is Talking About</span>
            </h2>
          </div>
          <Link href="/map" className="hidden md:flex items-center gap-2 text-sm text-be-muted hover:text-be-gold transition-colors no-underline">
            View all
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {places.map((place, i) => (
            <PlaceCard key={place.id} place={place} featured={i === 0} />
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <Link href="/map" className="be-btn-outline">
            See All Places
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PlaceCard({ place, featured }) {
  const catColor = CATEGORY_COLORS[place.category[0]] || '#C4A265';

  return (
    <div
      className={`be-card rounded-xl overflow-hidden cursor-pointer ${featured ? 'sm:col-span-2 lg:col-span-1' : ''}`}
      style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: featured ? 240 : 200 }}>
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="be-img-overlay" />

        {/* Category chip */}
        <div className="absolute top-3 left-3">
          <span className="be-label px-2 py-1 rounded-full text-white"
                style={{ background: catColor + '22', border: `1px solid ${catColor}55`, color: catColor, fontSize: '0.58rem' }}>
            {place.category[0]}
          </span>
        </div>

        {/* BE Secret */}
        {place.beSecret && (
          <div className="absolute top-3 right-3 be-tag" style={{ background: 'rgba(13,27,42,0.85)', borderColor: 'rgba(196,162,101,0.4)', fontSize: '0.55rem' }}>
            🔒 BE Secret
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="be-label text-be-muted mb-1" style={{ fontSize: '0.58rem' }}>
              {place.neighborhood}
            </div>
            <h3 className="be-headline text-lg text-be-cream leading-tight">{place.name}</h3>
          </div>
          {place.priceRange > 0 && (
            <span className="text-xs text-be-muted mt-1 flex-shrink-0">{PRICE[place.priceRange]}</span>
          )}
        </div>

        <p className="text-sm text-be-muted leading-relaxed line-clamp-2 mb-4">{place.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {place.tags.slice(0, 3).map(t => (
            <span key={t} className="be-tag" style={{ fontSize: '0.55rem' }}>{t}</span>
          ))}
        </div>

        {/* Footer */}
        {place.beRecommendation && (
          <div className="pt-3" style={{ borderTop: '1px solid rgba(196,162,101,0.08)' }}>
            <div className="flex items-start gap-2">
              <Star size={10} style={{ color: '#C4A265', marginTop: 2 }} fill="#C4A265" />
              <p className="text-xs text-be-text-dim line-clamp-2" style={{ fontStyle: 'italic' }}>
                {place.beRecommendation.substring(0, 80)}…
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
