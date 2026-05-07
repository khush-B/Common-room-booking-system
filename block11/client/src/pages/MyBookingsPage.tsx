import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsApi } from '../api/client';
import { Booking, BookingStatus } from '../types';
import BottomNavNew from '../components/layout/BottomNavNew';

const tabs: { key: string; label: string }[] = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'past', label: 'Past' },
  { key: 'cancelled', label: 'Cancelled' },
];

const statusConfig: Record<BookingStatus, { color: string; bg: string; icon: string }> = {
  CONFIRMED: { color: '#2e7d32', bg: '#2e7d3214', icon: 'check_circle' },
  PENDING: { color: '#D4763A', bg: '#D4763A14', icon: 'schedule' },
  CANCELLED: { color: '#ba1a1a', bg: '#ba1a1a14', icon: 'cancel' },
};

export default function MyBookingsPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('upcoming');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const fetchBookings = async (t: string) => {
    setLoading(true);
    try {
      const res = await bookingsApi.getAll(t);
      setBookings(res.bookings);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(tab); }, [tab]);

  const handleConfirm = async (id: number) => {
    setActionLoading(id);
    try { await bookingsApi.confirm(id); fetchBookings(tab); }
    catch {} finally { setActionLoading(null); }
  };

  const handleCancel = async (id: number) => {
    setActionLoading(id);
    try { await bookingsApi.cancel(id); fetchBookings(tab); }
    catch {} finally { setActionLoading(null); }
  };

  return (
    <div className="min-h-screen pb-28" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Header */}
      <header className="border-b" style={{ backgroundColor: '#FAF7F2', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-5xl mx-auto px-8 pt-6 pb-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-xl" style={{ color: '#D4763A' }}>apartment</span>
            <span className="text-sm font-bold tracking-widest uppercase" style={{ color: '#D4763A' }}>Block-11</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-6" style={{ color: '#1b1c1a' }}>My Bookings</h1>

          {/* Tabs */}
          <div className="flex gap-1">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="relative px-6 py-3 text-sm font-semibold transition-colors"
                style={{ color: tab === t.key ? '#0A4B4B' : '#58605d' }}
              >
                {t.label}
                {tab === t.key && (
                  <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full" style={{ backgroundColor: '#0A4B4B' }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 pt-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin w-8 h-8 border-3 rounded-full" style={{ borderColor: '#e0ddd7', borderTopColor: '#0A4B4B' }} />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined mb-4" style={{ fontSize: '56px', color: '#c4c8b9' }}>event_busy</span>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1b1c1a' }}>No {tab} bookings</h3>
            <p className="text-sm" style={{ color: '#58605d' }}>
              {tab === 'upcoming' ? 'Reserve a space to see your upcoming bookings here.' : `You have no ${tab} bookings.`}
            </p>
            {tab === 'upcoming' && (
              <button
                onClick={() => navigate('/home')}
                className="mt-6 px-8 py-3 rounded-xl font-bold text-white text-sm transition-all hover:brightness-110"
                style={{ backgroundColor: '#D4763A' }}
              >
                Explore Spaces
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {bookings.map(b => {
              const sc = statusConfig[b.status];
              return (
                <div key={b.id} className="rounded-2xl overflow-hidden transition-all hover:shadow-sm" style={{ backgroundColor: '#f6f3ee' }}>
                  <div className="relative h-36 overflow-hidden" style={{ backgroundColor: '#0A4B4B' }}>
                    {b.room?.image_url ? (
                      <img src={b.room.image_url} alt={b.room.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-white/30" style={{ fontSize: '42px' }}>meeting_room</span>
                      </div>
                    )}
                    <span
                      className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md"
                      style={{ backgroundColor: sc.bg, color: sc.color }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>{sc.icon}</span>
                      {b.status}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold mb-1" style={{ color: '#1b1c1a' }}>{b.room?.name || 'Room'}</h3>
                    <div className="flex items-center gap-4 text-sm mb-4" style={{ color: '#58605d' }}>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-base">event</span>
                        {new Date(b.booking_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-base">category</span>
                        {b.purpose}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {b.status === 'PENDING' && (
                        <button
                          onClick={() => handleConfirm(b.id)}
                          disabled={actionLoading === b.id}
                          className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110 disabled:opacity-50"
                          style={{ backgroundColor: '#2e7d32' }}
                        >
                          Confirm
                        </button>
                      )}
                      {b.status !== 'CANCELLED' && (
                        <button
                          onClick={() => handleCancel(b.id)}
                          disabled={actionLoading === b.id}
                          className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all hover:bg-black/5 disabled:opacity-50 border"
                          style={{ borderColor: '#ba1a1a40', color: '#ba1a1a' }}
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`/bookings/${b.id}`)}
                        className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all hover:bg-black/5 border"
                        style={{ borderColor: 'rgba(196,200,185,0.5)', color: '#0A4B4B' }}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <BottomNavNew />
    </div>
  );
}
