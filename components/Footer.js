import Link from 'next/link';
import { MapPin, Mail } from 'lucide-react';
import IgIcon from './IgIcon';

export default function Footer() {
  return (
    <footer style={{ background: '#060E1A', borderTop: '1px solid rgba(196,162,101,0.1)' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16 lg:py-20">

        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                   style={{ background: 'linear-gradient(135deg, #C4A265, #D4B577)' }}>
                <span className="text-xs font-bold" style={{ color: '#060E1A' }}>BE</span>
              </div>
              <div>
                <div className="be-label text-be-cream" style={{ fontSize: '0.6rem' }}>Boulevard</div>
                <div className="be-label text-be-gold" style={{ fontSize: '0.55rem', marginTop: '-2px' }}>Tel Aviv Map</div>
              </div>
            </div>
            <p className="text-sm text-be-text-dim leading-relaxed max-w-xs mb-6">
              The cultural heartbeat of Boulevard. A living, curated guide to the best of Tel Aviv — for those who call it home.
            </p>
            <div className="flex items-center gap-1 text-xs text-be-muted">
              <MapPin size={11} style={{ color: '#C4A265' }} />
              <span>Tel Aviv–Yafo</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="be-label text-be-cream mb-5" style={{ opacity: 0.5 }}>Explore</h4>
            <ul className="space-y-3">
              {[
                { href: '/map', label: 'Interactive Map' },
                { href: '/map?cat=restaurant', label: 'Restaurants & Cafés' },
                { href: '/map?cat=bar', label: 'Bars & Nightlife' },
                { href: '/map?cat=hidden', label: 'Hidden Gems' },
                { href: '/map?cat=wellness', label: 'Wellness' },
                { href: '/map?cat=outdoor', label: 'Beaches & Outdoor' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-be-muted hover:text-be-gold transition-colors no-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Content */}
          <div>
            <h4 className="be-label text-be-cream mb-5" style={{ opacity: 0.5 }}>Content</h4>
            <ul className="space-y-3">
              {[
                { href: '/weekly', label: 'Weekly Picks' },
                { href: '/weekly?format=hidden-gem', label: 'Hidden Gems' },
                { href: '/weekly?format=sunset-spot', label: 'Sunset Spots' },
                { href: '/creators', label: 'Creator Guides' },
                { href: '/weekly?format=neighborhood', label: 'Neighborhood Spotlights' },
                { href: '/weekly?format=only-in-tlv', label: 'Only in Tel Aviv' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-be-muted hover:text-be-gold transition-colors no-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="be-label text-be-cream mb-5" style={{ opacity: 0.5 }}>Community</h4>
            <ul className="space-y-3 mb-8">
              {[
                { label: 'Member Login',   href: '#' },
                { label: 'BE Events',      href: '#' },
                { label: 'Become a Creator', href: '#' },
                { label: 'Suggest a Place', href: '#' },
                { label: 'Admin Panel',    href: '/admin' },
              ].map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-be-muted hover:text-be-gold transition-colors no-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social */}
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded flex items-center justify-center transition-all"
                 style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.15)' }}>
                <IgIcon size={14} style={{ color: '#C4A265' }} />
              </a>
              <a href="#" className="w-9 h-9 rounded flex items-center justify-center transition-all"
                 style={{ background: 'rgba(196,162,101,0.08)', border: '1px solid rgba(196,162,101,0.15)' }}>
                <Mail size={14} style={{ color: '#C4A265' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="be-divider-full mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-be-muted" style={{ opacity: 0.4 }}>
            © 2025 BE Boulevard Map. A private platform for Boulevard residents.
          </p>
          <div className="flex items-center gap-6">
            <span className="be-label text-be-muted" style={{ fontSize: '0.55rem', opacity: 0.35 }}>
              Curated with intention
            </span>
            <div className="w-4 h-px" style={{ background: 'rgba(196,162,101,0.3)' }} />
            <span className="be-label text-be-gold" style={{ fontSize: '0.55rem', opacity: 0.6 }}>
              Tel Aviv · Est. 2025
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
