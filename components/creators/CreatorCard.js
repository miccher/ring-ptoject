import { MapPin, ArrowRight } from 'lucide-react';
import IgIcon from '../IgIcon';

export default function CreatorCard({ creator, expanded = false, onClick }) {
  if (expanded) {
    return (
      <div className="rounded-2xl overflow-hidden" style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.12)' }}>

        {/* Cover + avatar */}
        <div className="relative h-52">
          <img
            src={creator.image}
            alt={creator.name}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.45) saturate(0.8)' }}
          />
          <div className="absolute inset-0"
               style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(20,34,53,0.97) 100%)' }} />

          <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
            <div>
              <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>{creator.category}</div>
              <h3 className="be-headline text-2xl text-be-cream">{creator.name}</h3>
              <p className="text-xs text-be-text-dim">{creator.title}</p>
            </div>
            <div className="text-right">
              <div className="be-display text-xl text-be-gold">{creator.followers}</div>
              <div className="be-label text-be-muted" style={{ fontSize: '0.56rem' }}>followers</div>
            </div>
          </div>
        </div>

        <div className="p-5">

          {/* Quote */}
          <blockquote className="be-headline text-base italic text-be-cream mb-4 leading-snug" style={{ fontStyle: 'italic', fontWeight: 300 }}>
            {creator.quote}
          </blockquote>

          <p className="text-sm text-be-muted leading-relaxed mb-5">{creator.bio}</p>

          {/* Collaboration box */}
          <div className="p-4 rounded-xl mb-5" style={{ background: 'rgba(196,162,101,0.06)', border: '1px solid rgba(196,162,101,0.12)' }}>
            <div className="be-label text-be-gold mb-1.5" style={{ fontSize: '0.6rem' }}>✦ Collaboration</div>
            <div className="be-headline text-base text-be-cream mb-1">{creator.collaboration}</div>
            <p className="text-xs text-be-muted">{creator.collaborationDesc}</p>
          </div>

          {/* Route preview */}
          {creator.route && (
            <div className="mb-5">
              <div className="be-label text-be-muted mb-3" style={{ fontSize: '0.62rem', opacity: 0.6 }}>
                Featured Route · {creator.route.stops.length} stops · {creator.route.duration}
              </div>
              <div className="flex items-center gap-2">
                {creator.route.stops.slice(0, 4).map((stopId, i) => (
                  <div key={stopId} className="relative">
                    <div className="w-10 h-10 rounded-full overflow-hidden"
                         style={{ border: '2px solid rgba(196,162,101,0.3)' }}>
                      <img src={`https://picsum.photos/seed/${stopId}/80/80`} alt="" className="w-full h-full object-cover" />
                    </div>
                    {i < creator.route.stops.length - 1 && i < 3 && (
                      <div className="absolute top-1/2 -right-1.5 w-1 h-px" style={{ background: 'rgba(196,162,101,0.3)', transform: 'translateY(-50%)' }} />
                    )}
                  </div>
                ))}
                {creator.route.stops.length > 4 && (
                  <div className="w-10 h-10 rounded-full flex items-center justify-center be-glass">
                    <span className="be-label text-be-gold" style={{ fontSize: '0.6rem' }}>+{creator.route.stops.length - 4}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Secret list teaser */}
          {creator.secretList && creator.secretList.length > 0 && (
            <div className="p-3 rounded-lg mb-5"
                 style={{ background: 'rgba(77,150,255,0.05)', border: '1px solid rgba(77,150,255,0.12)' }}>
              <div className="be-label mb-2" style={{ color: '#4D96FF', fontSize: '0.6rem' }}>💎 {creator.name.split(' ')[0]}&apos;s Secret</div>
              <p className="text-xs text-be-muted italic">&ldquo;{creator.secretList[0].substring(0, 90)}…&rdquo;</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between">
            {creator.instagram && (
              <a href="#" className="flex items-center gap-1.5 text-sm text-be-muted hover:text-be-gold transition-colors">
                <IgIcon size={13} />
                {creator.instagram}
              </a>
            )}
            <button className="be-btn-primary ml-auto" style={{ padding: '9px 18px', fontSize: '0.62rem' }}>
              View Route
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Compact card
  return (
    <div
      className="be-card rounded-xl overflow-hidden cursor-pointer"
      style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}
      onClick={onClick}
    >
      <div className="relative h-40">
        <img src={creator.image} alt={creator.name}
             className="w-full h-full object-cover"
             style={{ filter: 'brightness(0.5) saturate(0.8)' }} />
        <div className="absolute inset-0"
             style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(20,34,53,0.95) 100%)' }} />
        <div className="absolute bottom-3 left-3">
          <div className="be-label text-be-gold" style={{ fontSize: '0.58rem' }}>{creator.category}</div>
          <div className="be-headline text-lg text-be-cream">{creator.name}</div>
        </div>
        <div className="absolute top-3 right-3">
          <div className="be-display text-lg text-be-gold">{creator.followers}</div>
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs text-be-muted line-clamp-2 mb-3">{creator.bio}</p>
        <div className="flex items-center gap-2">
          <MapPin size={10} style={{ color: '#C4A265' }} />
          <span className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>
            {creator.route ? creator.route.stops.length + ' stops' : 'Route available'}
          </span>
        </div>
      </div>
    </div>
  );
}
