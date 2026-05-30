import { useEffect } from 'react';
import { X, Star, Clock, MapPin, ExternalLink, Heart, Share2 } from 'lucide-react';
import IgIcon from '../IgIcon';
import { CATEGORIES } from '../../data/places';

const PRICE = ['', '₪', '₪₪', '₪₪₪', '₪₪₪₪'];

export default function PlaceModal({ place, onClose }) {
  const cat = CATEGORIES.find(c => c.id === place.category[0]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ background: 'rgba(6,14,26,0.85)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="w-full md:max-w-lg max-h-screen md:max-h-[85vh] overflow-y-auto rounded-t-2xl md:rounded-2xl"
        style={{ background: '#0D1B2A', border: '1px solid rgba(196,162,101,0.15)', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
      >

        {/* Image header */}
        <div className="relative" style={{ height: 240 }}>
          <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
          <div className="be-img-overlay" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(6,14,26,0.7)', backdropFilter: 'blur(8px)', border: '1px solid rgba(196,162,101,0.2)' }}
          >
            <X size={16} style={{ color: '#C4A265' }} />
          </button>

          {/* Category badge */}
          {cat && (
            <div className="absolute top-4 left-4">
              <span className="be-label px-2.5 py-1 rounded-full"
                    style={{ background: cat.color + '22', border: `1px solid ${cat.color}55`, color: cat.color, fontSize: '0.58rem' }}>
                {cat.emoji} {cat.label}
              </span>
            </div>
          )}

          {/* Secret badge */}
          {place.beSecret && (
            <div className="absolute bottom-4 left-4">
              <span className="be-tag" style={{ background: 'rgba(13,27,42,0.9)', borderColor: 'rgba(196,162,101,0.5)' }}>
                🔒 BE Secret List
              </span>
            </div>
          )}

          {/* Name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="be-label text-be-text-dim mb-1" style={{ fontSize: '0.6rem' }}>{place.neighborhood}</div>
            <h2 className="be-display text-2xl md:text-3xl text-be-cream">{place.name}</h2>
            {place.subtitle && <p className="text-xs text-be-text-dim mt-0.5">{place.subtitle}</p>}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5">

          {/* Meta row */}
          <div className="flex items-center gap-4 flex-wrap">
            {place.hours && (
              <div className="flex items-center gap-1.5">
                <Clock size={12} style={{ color: '#8A8A8A' }} />
                <span className="text-xs text-be-muted">{place.hours.split('|')[0].trim()}</span>
              </div>
            )}
            {place.priceRange > 0 && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-be-gold">{PRICE[place.priceRange]}</span>
              </div>
            )}
            {place.address && (
              <div className="flex items-center gap-1.5">
                <MapPin size={12} style={{ color: '#8A8A8A' }} />
                <span className="text-xs text-be-muted line-clamp-1">{place.address}</span>
              </div>
            )}
          </div>

          {/* Editorial */}
          <div>
            <p className="text-sm text-be-muted leading-relaxed">{place.editorial}</p>
          </div>

          {/* BE Recommendation */}
          {place.beRecommendation && (
            <div className="p-4 rounded-xl" style={{ background: 'rgba(196,162,101,0.07)', border: '1px solid rgba(196,162,101,0.12)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Star size={12} style={{ color: '#C4A265' }} fill="#C4A265" />
                <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>BE Recommendation</span>
              </div>
              <p className="text-sm text-be-cream italic leading-relaxed">{place.beRecommendation}</p>
            </div>
          )}

          {/* Insider tip */}
          {place.insiderTip && (
            <div className="flex items-start gap-3 p-3 rounded-xl"
                 style={{ background: 'rgba(77,150,255,0.06)', border: '1px solid rgba(77,150,255,0.12)' }}>
              <span className="text-sm flex-shrink-0">💡</span>
              <div>
                <div className="be-label text-xs mb-1" style={{ color: '#4D96FF' }}>Insider Tip</div>
                <p className="text-xs text-be-muted leading-relaxed">{place.insiderTip}</p>
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {place.tags.map(t => (
              <span key={t} className="be-tag" style={{ fontSize: '0.58rem' }}>{t}</span>
            ))}
          </div>

          {/* Full hours */}
          {place.hours && (
            <div>
              <div className="be-label text-be-muted mb-2" style={{ fontSize: '0.62rem', opacity: 0.6 }}>Opening Hours</div>
              <p className="text-xs text-be-muted">{place.hours}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button className="be-btn-primary flex-1 justify-center">
              <MapPin size={13} />
              Get Directions
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-lg flex-shrink-0"
                    style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.2)' }}>
              <Heart size={15} style={{ color: '#C4A265' }} />
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-lg flex-shrink-0"
                    style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.2)' }}>
              <Share2 size={15} style={{ color: '#C4A265' }} />
            </button>
            {place.instagram && (
              <button className="w-11 h-11 flex items-center justify-center rounded-lg flex-shrink-0"
                      style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.2)' }}>
                <IgIcon size={15} style={{ color: '#C4A265' }} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
