import dynamic from 'next/dynamic';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import BELayout from '../components/BELayout';
import FilterBar from '../components/map/FilterBar';
import PlaceCard from '../components/map/PlaceCard';
import PlaceModal from '../components/map/PlaceModal';
import { places, getPlacesByCategory } from '../data/places';
import { Search, List, Map as MapIcon, X, SlidersHorizontal } from 'lucide-react';

// Dynamic import prevents SSR issues with Leaflet
const MapView = dynamic(() => import('../components/map/MapView'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center" style={{ background: '#060E1A' }}>
      <div className="text-center">
        <div className="w-8 h-8 rounded-full border-2 border-be-gold border-t-transparent animate-spin mx-auto mb-3" />
        <div className="be-label text-be-muted" style={{ fontSize: '0.65rem' }}>Loading map…</div>
      </div>
    </div>
  ),
});

export default function MapPage() {
  const router = useRouter();
  const [category, setCategory] = useState(router.query.cat || 'all');
  const [search, setSearch] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [modalPlace, setModalPlace] = useState(null);
  const [view, setView] = useState('split'); // 'map' | 'list' | 'split'
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = getPlacesByCategory(category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [category, search]);

  const handleSelectPlace = (place) => {
    setSelectedPlace(place);
    setModalPlace(place);
  };

  return (
    <BELayout noFooter fullScreen>
      <div className="flex flex-col" style={{ height: '100vh', paddingTop: 64 }}>

        {/* Top bar */}
        <div className="flex-shrink-0 px-4 py-3 flex items-center gap-3"
             style={{ background: 'rgba(6,14,26,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(196,162,101,0.1)', zIndex: 20 }}>

          {/* Search */}
          <div className="relative flex-shrink-0" style={{ width: 220 }}>
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#8A8A8A' }} />
            <input
              type="text"
              placeholder="Search places…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(196,162,101,0.15)',
                borderRadius: 6,
                padding: '7px 10px 7px 30px',
                color: '#F5F0E8',
                fontSize: '0.78rem',
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
              }}
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2">
                <X size={12} style={{ color: '#8A8A8A' }} />
              </button>
            )}
          </div>

          {/* Filter bar scroll */}
          <div className="flex-1 min-w-0">
            <FilterBar active={category} onChange={setCategory} count={filtered.length} />
          </div>

          {/* View toggles */}
          <div className="flex-shrink-0 flex items-center gap-1 rounded-lg p-1"
               style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(196,162,101,0.1)' }}>
            {[
              { id: 'split', icon: SlidersHorizontal, label: 'Split' },
              { id: 'map',   icon: MapIcon,           label: 'Map' },
              { id: 'list',  icon: List,              label: 'List' },
            ].map(v => {
              const Icon = v.icon;
              return (
                <button
                  key={v.id}
                  onClick={() => setView(v.id)}
                  className="w-7 h-7 flex items-center justify-center rounded transition-all"
                  style={{
                    background: view === v.id ? 'rgba(196,162,101,0.15)' : 'transparent',
                    color: view === v.id ? '#C4A265' : '#8A8A8A',
                  }}
                  title={v.label}
                >
                  <Icon size={13} />
                </button>
              );
            })}
          </div>

          {/* Result count */}
          <div className="flex-shrink-0 hidden md:block">
            <span className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>
              {filtered.length} place{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {/* Main map + sidebar */}
        <div className="flex-1 flex overflow-hidden">

          {/* Sidebar - place list */}
          {(view === 'split' || view === 'list') && (
            <div
              className="flex-shrink-0 overflow-y-auto"
              style={{
                width: view === 'list' ? '100%' : 340,
                background: '#0A1628',
                borderRight: '1px solid rgba(196,162,101,0.08)',
              }}
            >
              <div className="p-3 space-y-2">
                {filtered.length === 0 ? (
                  <div className="text-center py-12 text-be-muted">
                    <div className="text-3xl mb-3">🗺</div>
                    <p className="text-sm">No places found</p>
                  </div>
                ) : filtered.map(place => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    compact
                    onClick={() => handleSelectPlace(place)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Map */}
          {(view === 'split' || view === 'map') && (
            <div className="flex-1 relative overflow-hidden">
              <MapView
                places={filtered}
                onSelectPlace={handleSelectPlace}
                selectedPlace={selectedPlace}
              />

              {/* Selected place mini card - floating */}
              {selectedPlace && view === 'map' && (
                <div
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 be-glass rounded-xl p-3 flex items-center gap-3 cursor-pointer"
                  style={{ maxWidth: 320, width: 'calc(100% - 32px)', zIndex: 10 }}
                  onClick={() => setModalPlace(selectedPlace)}
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={selectedPlace.image} alt={selectedPlace.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="be-label text-be-muted" style={{ fontSize: '0.58rem' }}>{selectedPlace.neighborhood}</div>
                    <div className="be-headline text-base text-be-cream leading-tight">{selectedPlace.name}</div>
                  </div>
                  <button className="be-btn-primary flex-shrink-0" style={{ padding: '7px 14px', fontSize: '0.6rem' }}>
                    Open
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Place detail modal */}
      {modalPlace && (
        <PlaceModal
          place={modalPlace}
          onClose={() => { setModalPlace(null); }}
        />
      )}
    </BELayout>
  );
}
