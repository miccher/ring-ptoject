import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, MapPin, ChevronRight } from 'lucide-react';

const navLinks = [
  { href: '/',         label: 'Home' },
  { href: '/map',      label: 'Map' },
  { href: '/weekly',   label: 'Weekly' },
  { href: '/creators', label: 'Creators' },
  { href: '/admin',    label: 'Admin',   dim: true },
];

export default function Navigation() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [router.pathname]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(6,14,26,0.95)'
            : 'linear-gradient(180deg, rgba(6,14,26,0.85) 0%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(196,162,101,0.1)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group no-underline">
              <div className="w-8 h-8 rounded-full flex items-center justify-center"
                   style={{ background: 'linear-gradient(135deg, #C4A265, #D4B577)', boxShadow: '0 0 16px rgba(196,162,101,0.4)' }}>
                <span className="text-xs font-bold text-be-navy-dark">BE</span>
              </div>
              <div>
                <div className="be-label text-be-cream" style={{ fontSize: '0.62rem', letterSpacing: '0.2em' }}>
                  Boulevard
                </div>
                <div className="be-label text-be-gold" style={{ fontSize: '0.55rem', letterSpacing: '0.22em', marginTop: '-2px' }}>
                  Tel Aviv Map
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${router.pathname === link.href ? 'active' : ''} ${link.dim ? 'opacity-40 hover:opacity-70' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button className="be-btn-outline" style={{ padding: '8px 18px', fontSize: '0.65rem' }}>
                Member Login
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded transition-colors"
              style={{ color: '#C4A265' }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-400"
        style={{
          background: 'rgba(6,14,26,0.98)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'opacity 0.3s ease, transform 0.35s ease',
        }}
      >
        <div className="flex flex-col justify-center h-full px-8 gap-1">
          {/* BE Logo large */}
          <div className="mb-10">
            <div className="be-display text-6xl text-be-gold mb-1">BE</div>
            <div className="be-label text-be-cream opacity-50" style={{ fontSize: '0.65rem' }}>Boulevard · Tel Aviv Map</div>
          </div>

          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between py-4 border-b no-underline group"
              style={{ borderColor: 'rgba(196,162,101,0.1)' }}
            >
              <span className="be-headline text-2xl text-be-cream group-hover:text-be-gold transition-colors">
                {link.label}
              </span>
              <ChevronRight size={16} style={{ color: 'rgba(196,162,101,0.4)' }} className="group-hover:text-be-gold transition-colors" />
            </Link>
          ))}

          <div className="mt-8">
            <button className="be-btn-primary w-full justify-center">
              <MapPin size={14} />
              Explore Map
            </button>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <div className="w-4 h-px" style={{ background: 'rgba(196,162,101,0.4)' }}></div>
            <span className="be-label opacity-30" style={{ fontSize: '0.58rem' }}>A Living Map of Tel Aviv</span>
          </div>
        </div>
      </div>
    </>
  );
}
