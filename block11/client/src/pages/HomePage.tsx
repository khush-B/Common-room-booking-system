import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboardApi, roomsApi } from '../api/client';
import { DashboardData, Room } from '../types';
import BottomNavNew from '../components/layout/BottomNavNew';

const amenityList = [
  { key: 'has_wi_fi', label: 'Wi-Fi', icon: 'wifi' },
  { key: 'has_ac', label: 'AC', icon: 'ac_unit' },
  { key: 'has_projector', label: 'Projector', icon: 'videocam' },
  { key: 'has_sound_system', label: 'Sound', icon: 'speaker' },
  { key: 'has_games', label: 'Games', icon: 'sports_esports' },
  { key: 'has_coffee_bar', label: 'Coffee', icon: 'coffee' },
];

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [d, r] = await Promise.all([dashboardApi.get(), roomsApi.getAll()]);
        setDashboard(d);
        setRooms(r.rooms);
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);

  const firstName = user?.full_name?.split(' ')[0] || user?.username || 'Resident';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF7F2' }}>
        <div className="animate-spin w-8 h-8 border-3 rounded-full" style={{ borderColor: '#e0ddd7', borderTopColor: '#0A4B4B' }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Header */}
      <header className="border-b" style={{ backgroundColor: '#FAF7F2', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-xl" style={{ color: '#D4763A' }}>apartment</span>
              <span className="text-sm font-bold tracking-widest uppercase" style={{ color: '#D4763A' }}>Block-11</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: '#1b1c1a' }}>
              Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {firstName}
            </h1>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-sm" style={{ backgroundColor: '#0A4B4B' }}>
            {firstName[0]?.toUpperCase()}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 pt-10">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {[
            { label: 'Active Rooms', value: dashboard?.roomCount ?? 0, icon: 'meeting_room', color: '#0A4B4B' },
            { label: 'Upcoming', value: dashboard?.upcomingCount ?? 0, icon: 'event_upcoming', color: '#D4763A' },
            { label: 'Total Capacity', value: dashboard?.capacity ?? 0, icon: 'groups', color: '#58605d' },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl p-6 flex items-center gap-5 transition-all hover:shadow-sm" style={{ backgroundColor: '#f6f3ee' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: s.color + '12' }}>
                <span className="material-symbols-outlined text-2xl" style={{ color: s.color }}>{s.icon}</span>
              </div>
              <div>
                <div className="text-3xl font-extrabold tracking-tight" style={{ color: '#1b1c1a' }}>{s.value}</div>
                <div className="text-sm font-medium" style={{ color: '#58605d' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Rooms Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: '#1b1c1a' }}>Available Spaces</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map(room => (
              <div
                key={room.id}
                className="rounded-2xl overflow-hidden transition-all hover:shadow-md cursor-pointer group"
                style={{ backgroundColor: '#f6f3ee' }}
                onClick={() => navigate(`/bookings/new/${room.id}`)}
              >
                <div className="relative h-48 overflow-hidden" style={{ backgroundColor: '#0A4B4B' }}>
                  {room.image_url ? (
                    <img src={room.image_url} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-white/30" style={{ fontSize: '56px' }}>meeting_room</span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-md" style={{ backgroundColor: 'rgba(10,75,75,0.75)' }}>
                    {room.capacity} seats
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#1b1c1a' }}>{room.name}</h3>
                  {room.description && (
                    <p className="text-sm mb-4 line-clamp-2" style={{ color: '#58605d' }}>{room.description}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {amenityList.filter(a => (room as any)[a.key]).map(a => (
                      <span key={a.key} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#0A4B4B10', color: '#0A4B4B' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>{a.icon}</span>
                        {a.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all hover:brightness-110 active:scale-[0.98] shadow-sm"
                    style={{ backgroundColor: '#D4763A' }}
                  >
                    Reserve Space
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        {dashboard?.recentBookings && dashboard.recentBookings.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight mb-6" style={{ color: '#1b1c1a' }}>Recent Activity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dashboard.recentBookings.slice(0, 4).map((b: any) => {
                const statusColor = b.status === 'CONFIRMED' ? '#2e7d32' : b.status === 'PENDING' ? '#D4763A' : '#ba1a1a';
                return (
                  <div
                    key={b.id}
                    className="rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition-all hover:shadow-sm"
                    style={{ backgroundColor: '#f6f3ee' }}
                    onClick={() => navigate(`/bookings/${b.id}`)}
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: statusColor + '14' }}>
                      <span className="material-symbols-outlined" style={{ color: statusColor }}>
                        {b.status === 'CONFIRMED' ? 'check_circle' : b.status === 'PENDING' ? 'schedule' : 'cancel'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm truncate" style={{ color: '#1b1c1a' }}>{b.room?.name || 'Room'}</div>
                      <div className="text-xs" style={{ color: '#58605d' }}>
                        {new Date(b.booking_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {b.purpose}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider" style={{ backgroundColor: statusColor + '14', color: statusColor }}>
                      {b.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <BottomNavNew />
    </div>
  );
}
