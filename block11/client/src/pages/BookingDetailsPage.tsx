import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { bookingsApi } from '../api/client';
import { Booking, BookingStatus } from '../types';

const amenities = [
  { key: 'has_wi_fi', label: 'Wi-Fi', icon: 'wifi' },
  { key: 'has_ac', label: 'AC', icon: 'ac_unit' },
  { key: 'has_projector', label: 'Projector', icon: 'videocam' },
  { key: 'has_sound_system', label: 'Sound System', icon: 'speaker' },
  { key: 'has_games', label: 'Games', icon: 'sports_esports' },
  { key: 'has_coffee_bar', label: 'Coffee Bar', icon: 'coffee' },
];

const statusTheme: Record<BookingStatus, { color: string; bg: string; bgStrip: string; icon: string; label: string }> = {
  CONFIRMED: { color: '#2e7d32', bg: '#2e7d3214', bgStrip: '#2e7d32', icon: 'check_circle', label: 'Confirmed' },
  PENDING: { color: '#D4763A', bg: '#D4763A14', bgStrip: '#D4763A', icon: 'schedule', label: 'Pending Confirmation' },
  CANCELLED: { color: '#ba1a1a', bg: '#ba1a1a14', bgStrip: '#ba1a1a', icon: 'cancel', label: 'Cancelled' },
};

export default function BookingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchBooking = async () => {
    try {
      const res = await bookingsApi.getById(Number(id));
      setBooking(res.booking);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBooking(); }, [id]);

  const handleConfirm = async () => {
    setActionLoading(true);
    try { await bookingsApi.confirm(Number(id)); fetchBooking(); }
    catch {} finally { setActionLoading(false); }
  };

  const handleCancel = async () => {
    setActionLoading(true);
    try { await bookingsApi.cancel(Number(id)); fetchBooking(); }
    catch {} finally { setActionLoading(false); }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF7F2' }}>
        <div className="animate-spin w-8 h-8 border-3 rounded-full" style={{ borderColor: '#e0ddd7', borderTopColor: '#0A4B4B' }} />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF7F2' }}>
        <p style={{ color: '#58605d' }}>Booking not found.</p>
      </div>
    );
  }

  const st = statusTheme[booking.status];
  const room = booking.room;

  return (
    <div className="min-h-screen pb-36" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-8 py-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5">
            <span className="material-symbols-outlined" style={{ color: '#0A4B4B' }}>arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight" style={{ color: '#0A4B4B' }}>Booking Details</h1>
        </div>
      </header>

      {/* Status Banner */}
      <div className="py-4" style={{ backgroundColor: st.bgStrip }}>
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-3">
          <span className="material-symbols-outlined text-white text-xl">{st.icon}</span>
          <span className="text-white font-bold">{st.label}</span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left - Details */}
          <div className="lg:col-span-3">
            {/* Room Hero */}
            {room && (
              <div className="rounded-2xl overflow-hidden mb-8" style={{ backgroundColor: '#f6f3ee' }}>
                <div className="h-56 overflow-hidden" style={{ backgroundColor: '#0A4B4B' }}>
                  {room.image_url ? (
                    <img src={room.image_url} alt={room.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-white/30" style={{ fontSize: '56px' }}>meeting_room</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-1" style={{ color: '#1b1c1a' }}>{room.name}</h2>
                  <div className="flex items-center gap-1.5 text-sm" style={{ color: '#58605d' }}>
                    <span className="material-symbols-outlined text-base">groups</span>{room.capacity} people capacity
                  </div>
                </div>
              </div>
            )}

            {/* Amenities */}
            {room && (
              <div className="mb-8">
                <h3 className="text-lg font-bold mb-4" style={{ color: '#1b1c1a' }}>Amenities</h3>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {amenities.map(a => {
                    const available = (room as any)[a.key];
                    return (
                      <div
                        key={a.key}
                        className="rounded-xl p-3 flex flex-col items-center gap-2 text-center"
                        style={{
                          backgroundColor: available ? '#0A4B4B0a' : '#f6f3ee',
                          opacity: available ? 1 : 0.4,
                        }}
                      >
                        <span className="material-symbols-outlined text-2xl" style={{ color: available ? '#0A4B4B' : '#c4c8b9' }}>{a.icon}</span>
                        <span className="text-xs font-medium" style={{ color: available ? '#0A4B4B' : '#c4c8b9' }}>{a.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right - Booking Info */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl p-6 sticky top-24" style={{ backgroundColor: '#f6f3ee' }}>
              <h3 className="text-lg font-bold mb-5" style={{ color: '#1b1c1a' }}>Booking Information</h3>
              <div className="space-y-4">
                {[
                  { label: 'Purpose', value: booking.purpose, icon: 'category' },
                  { label: 'Date', value: new Date(booking.booking_date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }), icon: 'event' },
                  { label: 'Booking ID', value: `#${booking.id}`, icon: 'tag' },
                  { label: 'Created', value: new Date(booking.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), icon: 'history' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0A4B4B10' }}>
                      <span className="material-symbols-outlined text-base" style={{ color: '#0A4B4B' }}>{item.icon}</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium mb-0.5" style={{ color: '#58605d' }}>{item.label}</div>
                      <div className="text-sm font-bold" style={{ color: '#1b1c1a' }}>{item.value}</div>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: st.bg }}>
                    <span className="material-symbols-outlined text-base" style={{ color: st.color }}>{st.icon}</span>
                  </div>
                  <div>
                    <div className="text-xs font-medium mb-0.5" style={{ color: '#58605d' }}>Status</div>
                    <div className="text-sm font-bold" style={{ color: st.color }}>{booking.status}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Actions */}
      {booking.status !== 'CANCELLED' && (
        <div className="fixed bottom-0 left-0 w-full border-t backdrop-blur-md z-50" style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}>
          <div className="max-w-5xl mx-auto px-8 py-5 flex gap-4">
            {booking.status === 'PENDING' && (
              <button
                onClick={handleConfirm}
                disabled={actionLoading}
                className="flex-1 py-3.5 rounded-xl font-bold text-white transition-all hover:brightness-110 disabled:opacity-50 shadow-sm"
                style={{ backgroundColor: '#2e7d32' }}
              >
                Confirm Booking
              </button>
            )}
            <button
              onClick={handleCancel}
              disabled={actionLoading}
              className="flex-1 py-3.5 rounded-xl font-bold transition-all hover:bg-red-50 disabled:opacity-50 border-2"
              style={{ borderColor: '#ba1a1a40', color: '#ba1a1a' }}
            >
              Cancel Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
