import { MapPin, Clock, Star, ExternalLink, Heart } from 'lucide-react';
import IgIcon from '../IgIcon';
import { useState } from 'react';
import { CATEGORIES } from '../../data/places';

const PRICE = ['', '₪', '₪₪', '₪₪₪', '₪₪₪₪'];

export default function PlaceCard({ place, compact = false, onClick }) {
  const [saved, setSaved] = useState(false);
  const cat = CATEGORIES.find(c => c.id === place.category[0]);

  if (compact) {
    return (
      <button
        onClick={onClick}
        className="w-full text-left flex gap-3 p-3 rounded-xl transition-all duration-200 group"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(196,162,101,0.06)' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(196,162,101,0.25)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(196,162,101,0.06)'}
      >
        <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
          <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-1">
            <h4 className="be-headline text-sm text-be-cream leading-tight line-clamp-1">{place.name}</h4>
            {place.priceRange > 0 && (
              <span className="text-xs text-be-muted flex-shrink-0">{PRICE[place.priceRange]}</span>
            )}
          </div>
          <p className="text-xs text-be-muted mt-0.5 flex items-center gap-1">
            <MapPin size={9} />
            {place.neighborhood}
          </p>
          <div className="flex flex-wrap gap-1 mt-1">
            {place.tags.slice(0, 2).map(t => (
              <span key={t} className="be-tag" style={{ fontSize: '0.52rem', padding: '1px 6px' }}>{t}</span>
            ))}
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden be-card" style={{ background: '#0D1B2A', border: '1px solid rgba(196,162,101,0.1)' }}>

      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 220 }}>
        <img src={place.image} alt={place.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        <div className="be-img-overlay" />

        {/* Actions */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => setSaved(!saved)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{ background: 'rgba(6,14,26,0.8)', border: '1px solid rgba(196,162,101,0.2)' }}
          >
            <Heart size={13} style={{ color: saved ? '#E63946' : '#C4A265' }} fill={saved ? '#E63946' : 'none'} />
          </button>
        </div>

        {/* Category */}
        {cat && (
          <div className="absolute top-3 left-3">
            <span className="be-label px-2 py-1 rounded-full text-white"
                  style={{ background: cat.color + '22', border: `1px solid ${cat.color}55`, color: cat.color, fontSize: '0.58rem' }}>
              {cat.emoji} {cat.label}
            </span>
          </div>
        )}

        {/* BE Secret */}
        {place.beSecret && (
          <div className="absolute bottom-3 left-3">
            <span className="be-tag" style={{ background: 'rgba(13,27,42,0.9)', borderColor: 'rgba(196,162,101,0.5)', fontSize: '0.58rem' }}>
              🔒 BE Secret
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">

        <div className="flex items-start justify-between mb-1">
          <div>
            <div className="be-label text-be-muted mb-1" style={{ fontSize: '0.58rem' }}>{place.neighborhood}</div>
            <h3 className="be-headline text-xl text-be-cream">{place.name}</h3>
            {place.subtitle && <p className="text-xs text-be-muted mt-0.5">{place.subtitle}</p>}
          </div>
          {place.priceRange > 0 && (
            <span className="text-sm text-be-muted mt-1">{PRICE[place.priceRange]}</span>
          )}
        </div>

        {/* Editorial description */}
        <p className="text-sm text-be-muted leading-relaxed mt-3 line-clamp-3">{place.editorial}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-3">
          {place.tags.slice(0, 4).map(t => (
            <span key={t} className="be-tag" style={{ fontSize: '0.56rem' }}>{t}</span>
          ))}
        </div>

        {/* BE Recommendation */}
        {place.beRecommendation && (
          <div className="mt-4 p-3 rounded-lg" style={{ background: 'rgba(196,162,101,0.06)', border: '1px solid rgba(196,162,101,0.1)' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Star size={10} style={{ color: '#C4A265' }} fill="#C4A265" />
              <span className="be-label text-be-gold" style={{ fontSize: '0.58rem' }}>BE Recommendation</span>
            </div>
            <p className="text-xs text-be-text-dim italic leading-relaxed">{place.beRecommendation}</p>
          </div>
        )}

        {/* Insider tip */}
        {place.insiderTip && (
          <div className="mt-3 flex items-start gap-2">
            <span className="text-xs flex-shrink-0 mt-0.5">💡</span>
            <p className="text-xs text-be-muted italic line-clamp-2">{place.insiderTip}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 pt-4 flex items-center justify-between" style={{ borderTop: '1px solid rgba(196,162,101,0.08)' }}>
          {place.hours && (
            <div className="flex items-center gap-1.5">
              <Clock size={11} style={{ color: '#8A8A8A' }} />
              <span className="text-xs text-be-muted">{place.hours.split('|')[0].trim()}</span>
            </div>
          )}
          <div className="flex items-center gap-2 ml-auto">
            {place.instagram && (
              <a href="#" className="w-7 h-7 rounded flex items-center justify-center"
                 style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.15)' }}>
                <IgIcon size={11} style={{ color: '#C4A265' }} />
              </a>
            )}
            <a href="#" className="w-7 h-7 rounded flex items-center justify-center"
               style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.15)' }}>
              <ExternalLink size={11} style={{ color: '#C4A265' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
