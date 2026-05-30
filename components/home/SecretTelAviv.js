import Link from 'next/link';
import { getSecretPlaces } from '../../data/places';
import { Lock, Eye } from 'lucide-react';

export default function SecretTelAviv() {
  const secrets = getSecretPlaces();

  return (
    <section className="py-20 lg:py-28" style={{ background: '#060E1A' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Secret place reveal */}
          <div>
            {/* Blur card */}
            <div className="relative rounded-2xl overflow-hidden mb-8 be-card"
                 style={{ height: 340 }}>
              {secrets[0] && (
                <>
                  <img
                    src={secrets[0].image}
                    alt="BE Secret"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ filter: 'blur(12px) brightness(0.4) saturate(0.5)', transform: 'scale(1.05)' }}
                  />
                  <div className="absolute inset-0"
                       style={{ background: 'radial-gradient(circle at center, rgba(13,27,42,0.2) 0%, rgba(6,14,26,0.8) 100%)' }} />
                </>
              )}

              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                     style={{ background: 'rgba(196,162,101,0.12)', border: '1px solid rgba(196,162,101,0.25)' }}>
                  <Lock size={20} style={{ color: '#C4A265' }} />
                </div>
                <span className="be-tag mb-4" style={{ fontSize: '0.6rem' }}>BE Secret List</span>
                <h3 className="be-display text-2xl text-be-cream mb-3">
                  The places we
                  <br />
                  don&apos;t publish publicly
                </h3>
                <p className="text-sm text-be-text-dim max-w-xs">
                  Location revealed to Boulevard members only. Some places ask to remain undiscovered.
                </p>
              </div>

              {/* Partial reveal on hover - CSS only */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>
                  {secrets.length} secret{secrets.length !== 1 ? 's' : ''} this week
                </span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#C4A265' }} />
                  <span className="be-label text-be-gold" style={{ fontSize: '0.58rem' }}>Live</span>
                </div>
              </div>
            </div>

            <Link href="/map?cat=hidden" className="be-btn-primary">
              <Eye size={14} />
              Unlock Member Secrets
            </Link>
          </div>

          {/* Right: Copy */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="be-divider" />
              <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>BE Secret List</span>
            </div>

            <h2 className="be-display text-4xl md:text-5xl text-be-cream mb-6 leading-tight">
              Some of the best
              <br />
              things in this city
              <br />
              <span className="be-text-gold italic" style={{ fontStyle: 'italic' }}>don&apos;t have signs.</span>
            </h2>

            <p className="text-base text-be-muted leading-relaxed mb-8" style={{ fontWeight: 300 }}>
              The courtyard bar behind the laundry. The chef&apos;s table that appears twice a month.
              The rooftop no one talks about. The grandmother&apos;s kitchen in Kerem.
            </p>

            <p className="text-base text-be-muted leading-relaxed mb-10" style={{ fontWeight: 300 }}>
              The BE Secret List is where we collect them. Updated weekly. Never published to the internet.
              For Boulevard residents only.
            </p>

            <div className="space-y-4">
              {[
                { num: '12', label: 'Active secrets this month' },
                { num: '3',  label: 'New additions this week' },
                { num: '0',  label: 'Instagram accounts (intentional)' },
              ].map(s => (
                <div key={s.num} className="flex items-center gap-4">
                  <div className="be-display text-3xl text-be-gold" style={{ minWidth: 48 }}>{s.num}</div>
                  <div className="text-sm text-be-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
