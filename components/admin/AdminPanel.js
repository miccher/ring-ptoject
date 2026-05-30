import { useState } from 'react';
import { places } from '../../data/places';
import { weeklyContent } from '../../data/weekly';
import { events } from '../../data/events';
import { creators } from '../../data/creators';
import {
  LayoutDashboard, MapPin, Newspaper, Calendar, Users,
  Plus, Search, Edit, Trash2, Eye, TrendingUp, Star,
  Bell, Settings, CheckCircle
} from 'lucide-react';

const TABS = [
  { id: 'dashboard', label: 'Dashboard',  icon: LayoutDashboard },
  { id: 'places',    label: 'Places',     icon: MapPin },
  { id: 'weekly',    label: 'Weekly',     icon: Newspaper },
  { id: 'events',    label: 'Events',     icon: Calendar },
  { id: 'creators',  label: 'Creators',   icon: Users },
  { id: 'settings',  label: 'Settings',   icon: Settings },
];

export default function AdminPanel() {
  const [tab, setTab] = useState('dashboard');
  const [search, setSearch] = useState('');

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#060E1A' }}>

      {/* Sidebar */}
      <div className="w-56 flex-shrink-0 flex flex-col" style={{ background: '#0A1628', borderRight: '1px solid rgba(196,162,101,0.1)' }}>
        <div className="p-5">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-full flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #C4A265, #D4B577)' }}>
              <span className="text-xs font-bold" style={{ color: '#060E1A', fontSize: '0.6rem' }}>BE</span>
            </div>
            <span className="be-label text-be-cream" style={{ fontSize: '0.65rem' }}>Boulevard Admin</span>
          </div>
          <div className="be-label text-be-muted mt-1" style={{ fontSize: '0.55rem', opacity: 0.5 }}>Content Management</div>
        </div>

        <div className="be-divider-full" />

        <nav className="flex-1 p-3">
          {TABS.map(t => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all"
                style={{
                  background: active ? 'rgba(196,162,101,0.12)' : 'transparent',
                  color: active ? '#C4A265' : 'rgba(245,240,232,0.5)',
                  fontSize: '0.75rem',
                  fontWeight: active ? 600 : 400,
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.04em',
                  textAlign: 'left',
                }}
              >
                <Icon size={14} />
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* Bottom user */}
        <div className="p-3 border-t" style={{ borderColor: 'rgba(196,162,101,0.08)' }}>
          <div className="flex items-center gap-2 px-2">
            <div className="w-7 h-7 rounded-full bg-be-navy-mid flex items-center justify-center">
              <span className="text-xs text-be-cream" style={{ fontFamily: 'Inter' }}>A</span>
            </div>
            <div>
              <div className="text-xs text-be-cream" style={{ fontFamily: 'Inter' }}>Admin</div>
              <div className="be-label text-be-muted" style={{ fontSize: '0.55rem' }}>Boulevard Team</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">

        {tab === 'dashboard'  && <DashboardTab />}
        {tab === 'places'     && <PlacesTab search={search} setSearch={setSearch} />}
        {tab === 'weekly'     && <WeeklyTab />}
        {tab === 'events'     && <EventsTab />}
        {tab === 'creators'   && <CreatorsTab />}
        {tab === 'settings'   && <SettingsTab />}
      </div>
    </div>
  );
}

function DashboardTab() {
  const stats = [
    { label: 'Total Places',    value: places.length,        icon: MapPin,     color: '#C4A265' },
    { label: 'Weekly Articles', value: weeklyContent.length, icon: Newspaper,  color: '#4D96FF' },
    { label: 'Upcoming Events', value: events.length,        icon: Calendar,   color: '#2CC990' },
    { label: 'Creators',        value: creators.length,      icon: Users,      color: '#E34C67' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>Overview</div>
        <h1 className="be-headline text-2xl text-be-cream">Dashboard</h1>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="p-5 rounded-xl"
                 style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}>
              <div className="flex items-center justify-between mb-3">
                <Icon size={16} style={{ color: s.color }} />
                <TrendingUp size={12} style={{ color: 'rgba(44,201,144,0.7)' }} />
              </div>
              <div className="be-display text-3xl text-be-cream mb-1">{s.value}</div>
              <div className="be-label text-be-muted" style={{ fontSize: '0.6rem' }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="p-5 rounded-xl" style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}>
          <h3 className="be-label text-be-cream mb-4" style={{ fontSize: '0.7rem' }}>Quick Actions</h3>
          <div className="space-y-2">
            {[
              { label: 'Add New Place',   icon: MapPin },
              { label: 'Create Weekly Content', icon: Newspaper },
              { label: 'Schedule Event', icon: Calendar },
              { label: 'Send Push Notification', icon: Bell },
            ].map(a => {
              const Icon = a.icon;
              return (
                <button key={a.label}
                        className="w-full flex items-center gap-3 p-2.5 rounded-lg text-left transition-all"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(196,162,101,0.07)', color: 'rgba(245,240,232,0.7)', fontSize: '0.78rem', fontFamily: 'Inter' }}
                >
                  <Icon size={13} style={{ color: '#C4A265' }} />
                  {a.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 rounded-xl" style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}>
          <h3 className="be-label text-be-cream mb-4" style={{ fontSize: '0.7rem' }}>Recent Activity</h3>
          <div className="space-y-3">
            {[
              { msg: 'New place added: Coffee Bar', time: '2h ago',  icon: '✓' },
              { msg: 'Weekly content published',    time: '5h ago',  icon: '📰' },
              { msg: 'Secret List updated (3 new)', time: '1d ago',  icon: '🔒' },
              { msg: 'Creator profile: Maya Cohen', time: '2d ago',  icon: '👤' },
              { msg: 'Push notification sent',       time: '2d ago',  icon: '🔔' },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                     style={{ background: 'rgba(196,162,101,0.1)', fontSize: '0.65rem' }}>
                  {a.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-be-cream" style={{ fontFamily: 'Inter' }}>{a.msg}</div>
                  <div className="be-label text-be-muted mt-0.5" style={{ fontSize: '0.55rem' }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured status */}
      <div className="p-5 rounded-xl" style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.08)' }}>
        <h3 className="be-label text-be-cream mb-4" style={{ fontSize: '0.7rem' }}>Currently Featured</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {places.filter(p => p.isFeatured).slice(0, 4).map(p => (
            <div key={p.id} className="flex items-center gap-2 p-2.5 rounded-lg"
                 style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(196,162,101,0.06)' }}>
              <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-be-cream line-clamp-1" style={{ fontFamily: 'Inter' }}>{p.name}</div>
                <div className="be-label text-be-muted" style={{ fontSize: '0.55rem' }}>{p.neighborhood}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlacesTab({ search, setSearch }) {
  const [showForm, setShowForm] = useState(false);
  const filtered = places.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.neighborhood.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>Manage</div>
          <h1 className="be-headline text-2xl text-be-cream">Places ({places.length})</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="be-btn-primary">
          <Plus size={14} />
          Add Place
        </button>
      </div>

      {/* Add form */}
      {showForm && <AddPlaceForm onClose={() => setShowForm(false)} />}

      {/* Search */}
      <div className="relative mb-5">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#8A8A8A' }} />
        <input
          type="text"
          placeholder="Search places..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="admin-input pl-9"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(196,162,101,0.08)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#142235', borderBottom: '1px solid rgba(196,162,101,0.08)' }}>
              {['Name', 'Neighborhood', 'Category', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontFamily: 'Inter', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(196,162,101,0.7)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id}
                  style={{ borderBottom: '1px solid rgba(196,162,101,0.05)', background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
                <td style={{ padding: '10px 14px' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div style={{ color: '#F5F0E8', fontSize: '0.8rem', fontFamily: 'Inter' }}>{p.name}</div>
                      {p.beSecret && <div style={{ color: '#C4A265', fontSize: '0.6rem', fontFamily: 'Inter' }}>🔒 Secret</div>}
                    </div>
                  </div>
                </td>
                <td style={{ padding: '10px 14px', color: '#8A8A8A', fontSize: '0.75rem', fontFamily: 'Inter' }}>
                  {p.neighborhood}
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 100, background: 'rgba(196,162,101,0.1)', border: '1px solid rgba(196,162,101,0.2)', color: '#C4A265', fontSize: '0.6rem', fontFamily: 'Inter', textTransform: 'uppercase' }}>
                    {p.category[0]}
                  </span>
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <div className="flex gap-1 flex-wrap">
                    {p.isFeatured  && <span style={{ color: '#C4A265',  fontSize: '0.62rem', fontFamily: 'Inter' }}>★ Featured</span>}
                    {p.isTrending  && <span style={{ color: '#2CC990',  fontSize: '0.62rem', fontFamily: 'Inter' }}>↑ Trending</span>}
                    {p.isNew       && <span style={{ color: '#4D96FF',  fontSize: '0.62rem', fontFamily: 'Inter' }}>✦ New</span>}
                  </div>
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <div className="flex items-center gap-2">
                    <button className="w-7 h-7 flex items-center justify-center rounded transition-colors"
                            style={{ background: 'rgba(77,150,255,0.1)', border: '1px solid rgba(77,150,255,0.2)' }}>
                      <Eye size={11} style={{ color: '#4D96FF' }} />
                    </button>
                    <button className="w-7 h-7 flex items-center justify-center rounded transition-colors"
                            style={{ background: 'rgba(196,162,101,0.1)', border: '1px solid rgba(196,162,101,0.2)' }}>
                      <Edit size={11} style={{ color: '#C4A265' }} />
                    </button>
                    <button className="w-7 h-7 flex items-center justify-center rounded transition-colors"
                            style={{ background: 'rgba(230,57,70,0.1)', border: '1px solid rgba(230,57,70,0.2)' }}>
                      <Trash2 size={11} style={{ color: '#E63946' }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AddPlaceForm({ onClose }) {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1500);
  };

  return (
    <div className="mb-6 p-6 rounded-xl" style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.15)' }}>
      <h3 className="be-headline text-lg text-be-cream mb-5">Add New Place</h3>
      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.6rem' }}>Place Name</label>
            <input className="admin-input" placeholder="e.g. Café du Marché" />
          </div>
          <div>
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.6rem' }}>Neighborhood</label>
            <input className="admin-input" placeholder="e.g. Neve Tzedek" />
          </div>
          <div>
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.6rem' }}>Category</label>
            <select className="admin-input">
              <option value="">Select category...</option>
              <option>restaurant</option><option>bar</option><option>wellness</option>
              <option>outdoor</option><option>architecture</option><option>art</option>
              <option>hidden</option><option>shops</option><option>work</option>
            </select>
          </div>
          <div>
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.6rem' }}>Opening Hours</label>
            <input className="admin-input" placeholder="Sun–Thu 9:00–22:00" />
          </div>
          <div className="md:col-span-2">
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.6rem' }}>Editorial Description</label>
            <textarea className="admin-input" rows={3} placeholder="What makes this place special..." />
          </div>
          <div className="md:col-span-2">
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.6rem' }}>BE Recommendation</label>
            <textarea className="admin-input" rows={2} placeholder="Insider tip for our members..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {saved
            ? <div className="flex items-center gap-2 text-sm" style={{ color: '#2CC990', fontFamily: 'Inter' }}>
                <CheckCircle size={14} /> Saved successfully
              </div>
            : <>
                <button type="submit" className="be-btn-primary">Save Place</button>
                <button type="button" onClick={onClose} className="be-btn-outline">Cancel</button>
              </>
          }
        </div>
      </form>
    </div>
  );
}

function WeeklyTab() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>Weekly Engine</div>
          <h1 className="be-headline text-2xl text-be-cream">Content ({weeklyContent.length})</h1>
        </div>
        <button className="be-btn-primary"><Plus size={14} /> Create Content</button>
      </div>

      <div className="space-y-3">
        {weeklyContent.map(item => (
          <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl"
               style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.06)' }}>
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="be-label mb-0.5" style={{ color: '#C4A265', fontSize: '0.6rem' }}>{item.format}</div>
              <div style={{ color: '#F5F0E8', fontSize: '0.875rem', fontFamily: 'Inter', fontWeight: 500 }} className="line-clamp-1">{item.title}</div>
              <div className="flex items-center gap-2 mt-0.5">
                <span style={{ color: '#8A8A8A', fontSize: '0.7rem', fontFamily: 'Inter' }}>{item.author}</span>
                <span style={{ color: '#8A8A8A', fontSize: '0.7rem' }}>·</span>
                <span style={{ color: '#8A8A8A', fontSize: '0.7rem', fontFamily: 'Inter' }}>{item.publishDate}</span>
                {item.featured && <span style={{ color: '#C4A265', fontSize: '0.65rem', fontFamily: 'Inter' }}>★ Featured</span>}
                {item.trending && <span style={{ color: '#2CC990', fontSize: '0.65rem', fontFamily: 'Inter' }}>↑ Trending</span>}
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button className="w-7 h-7 flex items-center justify-center rounded" style={{ background: 'rgba(196,162,101,0.1)' }}>
                <Edit size={11} style={{ color: '#C4A265' }} />
              </button>
              <button className="w-7 h-7 flex items-center justify-center rounded" style={{ background: 'rgba(230,57,70,0.1)' }}>
                <Trash2 size={11} style={{ color: '#E63946' }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsTab() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>Manage</div>
          <h1 className="be-headline text-2xl text-be-cream">Events ({events.length})</h1>
        </div>
        <button className="be-btn-primary"><Plus size={14} /> Add Event</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map(ev => (
          <div key={ev.id} className="flex gap-3 p-4 rounded-xl"
               style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.06)' }}>
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div style={{ color: '#F5F0E8', fontSize: '0.85rem', fontFamily: 'Inter', fontWeight: 500 }} className="line-clamp-1 mb-0.5">{ev.title}</div>
              <div style={{ color: '#8A8A8A', fontSize: '0.72rem', fontFamily: 'Inter' }}>{ev.date} · {ev.time}</div>
              <div style={{ color: '#8A8A8A', fontSize: '0.72rem', fontFamily: 'Inter' }} className="line-clamp-1">{ev.venue}</div>
              <div className="flex gap-2 mt-1">
                {ev.featured && <span style={{ color: '#C4A265', fontSize: '0.62rem', fontFamily: 'Inter' }}>★</span>}
                {ev.beExclusive && <span style={{ color: '#E63946', fontSize: '0.62rem', fontFamily: 'Inter' }}>🔒 Exclusive</span>}
              </div>
            </div>
            <div className="flex flex-col gap-1.5 flex-shrink-0">
              <button className="w-7 h-7 flex items-center justify-center rounded" style={{ background: 'rgba(196,162,101,0.1)' }}>
                <Edit size={11} style={{ color: '#C4A265' }} />
              </button>
              <button className="w-7 h-7 flex items-center justify-center rounded" style={{ background: 'rgba(230,57,70,0.1)' }}>
                <Trash2 size={11} style={{ color: '#E63946' }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CreatorsTab() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>Manage</div>
          <h1 className="be-headline text-2xl text-be-cream">Creators ({creators.length})</h1>
        </div>
        <button className="be-btn-primary"><Plus size={14} /> Add Creator</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {creators.map(c => (
          <div key={c.id} className="flex gap-3 p-4 rounded-xl"
               style={{ background: '#142235', border: '1px solid rgba(196,162,101,0.06)' }}>
            <img src={c.image} alt={c.name} className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                 style={{ border: '2px solid rgba(196,162,101,0.2)' }} />
            <div className="flex-1 min-w-0">
              <div style={{ color: '#F5F0E8', fontSize: '0.875rem', fontFamily: 'Inter', fontWeight: 500 }}>{c.name}</div>
              <div style={{ color: '#C4A265', fontSize: '0.7rem', fontFamily: 'Inter' }}>{c.title}</div>
              <div style={{ color: '#8A8A8A', fontSize: '0.7rem', fontFamily: 'Inter' }}>{c.instagram} · {c.followers}</div>
              {c.featured && <span style={{ color: '#C4A265', fontSize: '0.62rem', fontFamily: 'Inter' }}>★ Featured</span>}
            </div>
            <div className="flex flex-col gap-1.5 flex-shrink-0">
              <button className="w-7 h-7 flex items-center justify-center rounded" style={{ background: 'rgba(196,162,101,0.1)' }}>
                <Edit size={11} style={{ color: '#C4A265' }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="p-8 max-w-xl">
      <div className="mb-8">
        <div className="be-label text-be-gold mb-1" style={{ fontSize: '0.62rem' }}>Configuration</div>
        <h1 className="be-headline text-2xl text-be-cream">Settings</h1>
      </div>
      <div className="space-y-5">
        {[
          { label: 'Platform Name', value: 'BE Boulevard Map', type: 'text' },
          { label: 'City Focus', value: 'Tel Aviv–Yafo', type: 'text' },
          { label: 'Weekly Email Subject', value: 'This Week on BE Map', type: 'text' },
          { label: 'Featured Places Limit', value: '6', type: 'number' },
          { label: 'Secret List Access', value: 'Members Only', type: 'select' },
        ].map(s => (
          <div key={s.label}>
            <label className="be-label text-be-muted block mb-1.5" style={{ fontSize: '0.62rem' }}>{s.label}</label>
            {s.type === 'select'
              ? <select className="admin-input"><option>{s.value}</option><option>All Users</option></select>
              : <input type={s.type} className="admin-input" defaultValue={s.value} />
            }
          </div>
        ))}

        <div className="pt-2">
          <button className="be-btn-primary">
            <CheckCircle size={14} />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
