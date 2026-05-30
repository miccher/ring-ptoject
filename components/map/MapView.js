import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Star, Clock, MapPin, Heart } from 'lucide-react';
import { CATEGORIES } from '../../data/places';

const PRICE = ['', '₪', '₪₪', '₪₪₪', '₪₪₪₪'];

// Build custom divIcon for each place
function buildIcon(place) {
  const cat = CATEGORIES.find(c => c.id === place.category[0]);
  const color = cat ? cat.color : '#C4A265';
  const isSecret = place.beSecret;

  const svgContent = isSecret
    ? `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
         <circle cx="14" cy="14" r="13" fill="${color}22" stroke="${color}" stroke-width="1.5"/>
         <text x="14" y="18" text-anchor="middle" font-size="12">🔒</text>
       </svg>`
    : `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
         <circle cx="14" cy="14" r="11" fill="${color}30" stroke="${color}" stroke-width="1.8"/>
         <circle cx="14" cy="14" r="5" fill="${color}"/>
       </svg>`;

  return L.divIcon({
    html: svgContent,
    className: '',
    iconSize:   [28, 28],
    iconAnchor: [14, 14],
    popupAnchor:[0, -16],
  });
}

// Component to fly to a place
function FlyTo({ place }) {
  const map = useMap();
  useEffect(() => {
    if (place) {
      map.flyTo([place.lat, place.lng], 15, { duration: 1.2 });
    }
  }, [place, map]);
  return null;
}

export default function MapView({ places, onSelectPlace, selectedPlace }) {
  const center = [32.0753, 34.7757]; // Tel Aviv center

  return (
    <div style={{ width: '100%', height: '100%', borderRadius: 'inherit' }}>
      <MapContainer
        center={center}
        zoom={13}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
      >
        {/* Dark tile layer */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains="abcd"
          maxZoom={19}
        />

        {/* Fly to selected place */}
        {selectedPlace && <FlyTo place={selectedPlace} />}

        {/* Place markers */}
        {places.map(place => (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={buildIcon(place)}
            eventHandlers={{
              click: () => onSelectPlace(place),
            }}
          >
            <Popup
              maxWidth={260}
              closeButton={true}
              className="be-popup"
            >
              <MapPopup place={place} onOpen={() => onSelectPlace(place)} />
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

function MapPopup({ place, onOpen }) {
  const cat = CATEGORIES.find(c => c.id === place.category[0]);
  const color = cat ? cat.color : '#C4A265';

  return (
    <div style={{ padding: 0, minWidth: 220 }}>
      {/* Image */}
      <div style={{ height: 120, overflow: 'hidden', borderRadius: '6px 6px 0 0', marginBottom: 0 }}>
        <img src={place.image} alt={place.name}
             style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 12px', background: 'rgba(13,27,42,0.97)' }}>
        {/* Category */}
        <div style={{ marginBottom: 4 }}>
          <span style={{
            display: 'inline-block',
            padding: '2px 8px',
            borderRadius: 100,
            background: color + '18',
            border: `1px solid ${color}45`,
            color: color,
            fontSize: '0.58rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontFamily: 'Inter, sans-serif',
          }}>
            {cat ? cat.emoji + ' ' + cat.label : place.category[0]}
          </span>
        </div>

        <div style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '1.05rem', fontWeight: 500, color: '#F5F0E8', lineHeight: 1.2, marginBottom: 4 }}>
          {place.name}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span style={{ color: '#8A8A8A', fontSize: '0.7rem', fontFamily: 'Inter, sans-serif' }}>
            {place.neighborhood}
          </span>
          {place.priceRange > 0 && (
            <>
              <span style={{ color: 'rgba(138,138,138,0.4)' }}>·</span>
              <span style={{ color: '#8A8A8A', fontSize: '0.7rem', fontFamily: 'Inter, sans-serif' }}>
                {PRICE[place.priceRange]}
              </span>
            </>
          )}
        </div>

        <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: '0.72rem', fontFamily: 'Inter, sans-serif', lineHeight: 1.5, marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {place.description}
        </p>

        <button
          onClick={onOpen}
          style={{
            width: '100%',
            padding: '7px',
            background: 'linear-gradient(135deg, #C4A265, #D4B577)',
            color: '#060E1A',
            fontSize: '0.65rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            border: 'none',
            borderRadius: 2,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}
