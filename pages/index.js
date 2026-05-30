import BELayout from '../components/BELayout';
import Hero from '../components/home/Hero';
import TrendingSection from '../components/home/TrendingSection';
import WeeklyHighlight from '../components/home/WeeklyHighlight';
import FeaturedCreator from '../components/home/FeaturedCreator';
import EventsSection from '../components/home/EventsSection';
import NeighborhoodSection from '../components/home/NeighborhoodSection';
import SecretTelAviv from '../components/home/SecretTelAviv';
import { Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <BELayout>
      <Hero />
      <TrendingSection />
      <WeeklyHighlight />
      <FeaturedCreator />
      <EventsSection />
      <NeighborhoodSection />
      <SecretTelAviv />
      <NewsletterBanner />
    </BELayout>
  );
}

function NewsletterBanner() {
  return (
    <section className="py-20 lg:py-28" style={{ background: '#0D1B2A' }}>
      <div className="max-w-3xl mx-auto px-5 lg:px-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="be-divider" />
          <span className="text-base" style={{ color: '#C4A265' }}>✦</span>
          <div className="be-divider" />
        </div>
        <h2 className="be-display text-4xl md:text-5xl text-be-cream mb-5">
          The Weekly Edit,
          <br />
          <span className="be-text-gold">delivered Friday morning.</span>
        </h2>
        <p className="text-sm text-be-muted leading-relaxed mb-8 max-w-md mx-auto">
          Three new places, one hidden gem, and the weekend guide — sent at 8am every Friday.
          For Boulevard residents only.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 admin-input text-center sm:text-left"
          />
          <button className="be-btn-primary flex-shrink-0">
            <Sparkles size={13} />
            Subscribe
          </button>
        </div>
        <p className="text-xs text-be-muted mt-4" style={{ opacity: 0.5 }}>
          Boulevard residents only. No spam, ever.
        </p>
      </div>
    </section>
  );
}
