import Link from 'next/link';
import { getFeaturedEvents } from '../../data/events';
import { Calendar, Clock, MapPin, Lock, ArrowRight } from 'lucide-react';

const CAT_COLORS = { music: '#9B5DE5', wellness: '#2CC990', culture: '#E34C67', food: '#F4845F' };

export default function EventsSection() {
  const events = getFeaturedEvents();

  return (
    <section className="py-20 lg:py-28" style={{ background: '#060E1A' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Calendar size={14} style={{ color: '#C4A265' }} />
              <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>This Week</span>
            </div>
            <h2 className="be-display text-4xl md:text-5xl text-be-cream">
              Events
              <br />
              <span className="be-text-gold">Worth Your Time</span>
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <span className="be-tag" style={{ background: 'rgba(230,57,70,0.1)', borderColor: 'rgba(230,57,70,0.3)', color: '#E63946' }}>
              🔒 3 BE Exclusives This Week
            </span>
          </div>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} large={i === 0} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 p-5 rounded-xl"
             style={{ background: 'rgba(196,162,101,0.05)', border: '1px solid rgba(196,162,101,0.12)' }}>
          <div className="flex-1">
            <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>BE Secret Dinner</div>
            <div className="be-headline text-lg text-be-cream">Members-only dinner for 20 on June 12th.</div>
            <p className="text-xs text-be-muted mt-1">Location revealed 24 hours before. Chef remains anonymous.</p>
          </div>
          <button className="be-btn-primary flex-shrink-0">
            <Lock size={12} />
            RSVP as Member
          </button>
        </div>
      </div>
    </section>
  );
}

function EventCard({ event, large }) {
  const catColor = CAT_COLORS[event.category] || '#C4A265';

  // Format date nicely
  const dateObj = new Date(event.date);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const dayNum  = dateObj.getDate();
  const month   = dateObj.toLocaleDateString('en-US', { month: 'short' });

  return (
    <div
      className={`be-card rounded-xl overflow-hidden ${large ? 'md:col-span-2' : ''}`}
      style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: large ? 220 : 160 }}>
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="be-img-overlay" />

        {/* Date badge */}
        <div className="absolute top-3 left-3 flex items-center">
          <div className="be-glass rounded-lg px-2 py-1.5 text-center">
            <div className="be-label text-be-gold" style={{ fontSize: '0.55rem' }}>{dayName}</div>
            <div className="be-display text-xl text-be-cream leading-none">{dayNum}</div>
            <div className="be-label text-be-muted" style={{ fontSize: '0.52rem' }}>{month}</div>
          </div>
        </div>

        {/* BE Exclusive badge */}
        {event.beExclusive && (
          <div className="absolute top-3 right-3">
            <span className="be-tag" style={{ background: 'rgba(230,57,70,0.15)', borderColor: 'rgba(230,57,70,0.4)', color: '#E63946', fontSize: '0.55rem' }}>
              <Lock size={8} className="inline mr-1" />
              BE Only
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="be-label" style={{ color: catColor, fontSize: '0.58rem' }}>{event.category}</span>
        </div>
        <h3 className="be-headline text-base text-be-cream leading-tight mb-2 line-clamp-2">{event.title}</h3>

        <div className="space-y-1 mb-3">
          <div className="flex items-center gap-2">
            <Clock size={10} style={{ color: '#8A8A8A' }} />
            <span className="text-xs text-be-muted">{event.time}–{event.endTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={10} style={{ color: '#8A8A8A' }} />
            <span className="text-xs text-be-muted line-clamp-1">{event.venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(196,162,101,0.07)' }}>
          <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>{event.price}</span>
          <button className="be-label text-be-muted hover:text-be-gold transition-colors" style={{ fontSize: '0.6rem' }}>
            Details →
          </button>
        </div>
      </div>
    </div>
  );
}
