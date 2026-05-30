import Link from 'next/link';

const neighborhoods = [
  { name: 'Neve Tzedek',    desc: 'The soul of old Tel Aviv', image: 'seed/neve-tzedek-hood', places: 12, filter: 'neve-tzedek' },
  { name: 'Florentin',      desc: 'Creative, raw, essential', image: 'seed/florentin-hood',   places: 9,  filter: 'florentin' },
  { name: 'Rothschild',     desc: 'Where the city thinks',   image: 'seed/rothschild-hood',   places: 15, filter: 'rothschild' },
  { name: 'Jaffa',          desc: '4,000 years of story',    image: 'seed/jaffa-hood',        places: 18, filter: 'jaffa' },
  { name: 'Tel Aviv Port',  desc: 'The city at leisure',     image: 'seed/namal-hood',        places: 8,  filter: 'port' },
  { name: 'Kerem HaTeimanim', desc: 'Spice and community',  image: 'seed/kerem-hood',        places: 7,  filter: 'kerem' },
];

export default function NeighborhoodSection() {
  return (
    <section className="py-20 lg:py-28" style={{ background: '#0D1B2A' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="be-divider" />
            <span className="be-label text-be-gold" style={{ fontSize: '0.62rem' }}>Explore by Neighborhood</span>
            <div className="be-divider" />
          </div>
          <h2 className="be-display text-4xl md:text-5xl text-be-cream">
            Every Quarter,
            <br />
            <span className="be-text-gold">Its Own Character</span>
          </h2>
          <p className="text-sm text-be-muted max-w-lg mx-auto mt-4 leading-relaxed">
            Tel Aviv is not one city — it&apos;s a sequence of distinct neighborhoods, each with its own rhythm,
            history, and texture. Start here.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {neighborhoods.map((hood, i) => (
            <Link
              key={hood.name}
              href={`/map?neighborhood=${hood.filter}`}
              className="relative rounded-xl overflow-hidden be-card cursor-pointer no-underline group"
              style={{ height: i < 2 ? 280 : 200 }}
            >
              <img
                src={`https://picsum.photos/${hood.image}/600/400`}
                alt={hood.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ filter: 'brightness(0.6) saturate(0.85)' }}
              />
              <div className="absolute inset-0"
                   style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(6,14,26,0.9) 100%)' }} />

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="be-headline text-xl text-be-cream mb-0.5">{hood.name}</h3>
                <p className="text-xs text-be-text-dim">{hood.desc}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <div className="w-3 h-px" style={{ background: '#C4A265' }} />
                  <span className="be-label text-be-gold" style={{ fontSize: '0.55rem' }}>{hood.places} places</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link href="/map" className="be-btn-outline">
            Open Full Map
          </Link>
        </div>
      </div>
    </section>
  );
}
