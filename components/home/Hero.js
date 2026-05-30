import Link from 'next/link';
import { MapPin, ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/seed/telaviv-hero-boulevard/1920/1080"
          alt="Tel Aviv"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.55) saturate(0.9)' }}
        />
        {/* Layered overlays */}
        <div className="absolute inset-0"
             style={{ background: 'linear-gradient(180deg, rgba(6,14,26,0.3) 0%, rgba(6,14,26,0.1) 40%, rgba(6,14,26,0.7) 75%, rgba(6,14,26,0.97) 100%)' }} />
        <div className="absolute inset-0"
             style={{ background: 'linear-gradient(90deg, rgba(6,14,26,0.4) 0%, transparent 60%)' }} />
      </div>

      {/* Floating location chip */}
      <div className="absolute top-28 left-5 lg:left-10">
        <div className="be-glass flex items-center gap-2 px-3 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#2CC990' }} />
          <span className="be-label text-be-cream" style={{ fontSize: '0.58rem' }}>Live · Tel Aviv–Yafo</span>
        </div>
      </div>

      {/* Right side ambient stats */}
      <div className="absolute right-5 lg:right-10 top-1/3 hidden lg:flex flex-col gap-6 items-end">
        {[
          { num: '220+', label: 'Curated Places' },
          { num: '14',   label: 'Categories' },
          { num: '6',    label: 'Creator Guides' },
        ].map(s => (
          <div key={s.num} className="text-right">
            <div className="be-display text-3xl text-be-gold" style={{ lineHeight: 1 }}>{s.num}</div>
            <div className="be-label text-be-text-dim mt-1" style={{ fontSize: '0.58rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 pb-20 lg:pb-28">

        {/* BE pill label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="be-tag">BE Boulevard Map</span>
          <div className="w-8 h-px" style={{ background: 'rgba(196,162,101,0.4)' }} />
          <span className="be-label text-be-text-dim" style={{ fontSize: '0.6rem' }}>Season 2025</span>
        </div>

        {/* Main headline */}
        <h1 className="be-display text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-be-cream mb-4 max-w-4xl">
          Tel Aviv,
          <br />
          <span className="be-text-gold italic" style={{ fontStyle: 'italic', fontWeight: 300 }}>curated.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base md:text-lg text-be-text-dim max-w-lg mb-10 leading-relaxed" style={{ fontWeight: 300 }}>
          The cultural operating system for Boulevard residents. Discover the city's finest restaurants,
          hidden bars, wellness rituals, art spaces, and secret places — week by week.
        </p>

        {/* CTA group */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <Link href="/map" className="be-btn-primary">
            <MapPin size={14} />
            Explore the Map
          </Link>
          <Link href="/weekly" className="be-btn-outline">
            This Week's Picks
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Weekly highlight card */}
        <div className="be-glass rounded-xl p-5 max-w-md group cursor-pointer hover:border-be-gold transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src="https://picsum.photos/seed/hidden-florentin/200/200"
                alt="This week's hidden gem"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="be-tag" style={{ background: 'rgba(77,150,255,0.12)', borderColor: 'rgba(77,150,255,0.3)', color: '#4D96FF', fontSize: '0.58rem' }}>
                  💎 Hidden Gem
                </span>
                <span className="be-label text-be-text-faint" style={{ fontSize: '0.55rem' }}>This Week</span>
              </div>
              <h3 className="be-headline text-be-cream text-base leading-tight mb-1">
                The Unmarked Door on Florentin Street
              </h3>
              <p className="text-xs text-be-muted line-clamp-2">
                A courtyard bar with no sign, natural wine, and live oud on Thursdays.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: '1px solid rgba(196,162,101,0.1)' }}>
            <Star size={10} style={{ color: '#C4A265' }} fill="#C4A265" />
            <span className="be-label text-be-gold" style={{ fontSize: '0.58rem' }}>BE Recommendation</span>
            <div className="flex-1" />
            <span className="be-label text-be-text-faint group-hover:text-be-gold transition-colors" style={{ fontSize: '0.58rem' }}>
              Read more →
            </span>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-be-gold opacity-40" />
        <div className="w-1 h-1 rounded-full bg-be-gold opacity-60 animate-bounce" />
      </div>
    </section>
  );
}
