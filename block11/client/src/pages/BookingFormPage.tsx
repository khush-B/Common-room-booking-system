import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { roomsApi, bookingsApi } from '../api/client';
import { Room } from '../types';

const purposes = [
  { value: 'Birthday', icon: 'cake', label: 'Birthday' },
  { value: 'Meeting', icon: 'groups', label: 'Meeting' },
  { value: 'Movie Night', icon: 'movie', label: 'Movie Night' },
  { value: 'Other', icon: 'more_horiz', label: 'Other' },
];

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getCalendarDays(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  let startDay = first.getDay() - 1;
  if (startDay < 0) startDay = 6;
  const days: (Date | null)[] = Array(startDay).fill(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
  return days;
}

function fmt(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function BookingFormPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState<Room | null>(null);
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [purpose, setPurpose] = useState('');
  const [month, setMonth] = useState(() => { const n = new Date(); return { year: n.getFullYear(), month: n.getMonth() }; });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [roomRes, datesRes] = await Promise.all([
          roomsApi.getById(Number(roomId)),
          roomsApi.getBookedDates(Number(roomId))
        ]);
        setRoom(roomRes.room);
        setBookedDates(datesRes.dates);
      } catch {}
      finally { setLoading(false); }
    })();
  }, [roomId]);

  const days = useMemo(() => getCalendarDays(month.year, month.month), [month]);
  const today = fmt(new Date());
  const monthLabel = new Date(month.year, month.month).toLocaleString('en-US', { month: 'long', year: 'numeric' });

  const prevMonth = () => setMonth(m => m.month === 0 ? { year: m.year - 1, month: 11 } : { year: m.year, month: m.month - 1 });
  const nextMonth = () => setMonth(m => m.month === 11 ? { year: m.year + 1, month: 0 } : { year: m.year, month: m.month + 1 });

  const handleSubmit = async () => {
    if (!selectedDate || !purpose) return;
    setSubmitting(true); setError(''); setSuccess('');
    try {
      await bookingsApi.create({ roomId: Number(roomId), bookingDate: selectedDate, purpose });
      setSuccess('Booking created successfully!');
      setTimeout(() => navigate('/bookings'), 1500);
    } catch (err: any) { setError(err.message); }
    finally { setSubmitting(false); }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF7F2' }}>
        <div className="animate-spin w-8 h-8 border-3 rounded-full" style={{ borderColor: '#e0ddd7', borderTopColor: '#0A4B4B' }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-8 py-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5">
            <span className="material-symbols-outlined" style={{ color: '#0A4B4B' }}>arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight" style={{ color: '#0A4B4B' }}>Reserve Space</h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 pt-10 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left - Calendar & Purpose */}
          <div className="lg:col-span-3">
            {/* Calendar */}
            <div className="rounded-2xl p-6 mb-8" style={{ backgroundColor: '#f6f3ee' }}>
              <div className="flex items-center justify-between mb-6">
                <button onClick={prevMonth} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors">
                  <span className="material-symbols-outlined" style={{ color: '#0A4B4B' }}>chevron_left</span>
                </button>
                <h3 className="text-lg font-bold" style={{ color: '#1b1c1a' }}>{monthLabel}</h3>
                <button onClick={nextMonth} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors">
                  <span className="material-symbols-outlined" style={{ color: '#0A4B4B' }}>chevron_right</span>
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAY_LABELS.map(d => (
                  <div key={d} className="text-center text-xs font-bold py-2" style={{ color: '#58605d' }}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, i) => {
                  if (!day) return <div key={i} />;
                  const ds = fmt(day);
                  const isBooked = bookedDates.includes(ds);
                  const isPast = ds < today;
                  const isSelected = ds === selectedDate;
                  const isToday = ds === today;
                  const disabled = isBooked || isPast;

                  return (
                    <button
                      key={i}
                      disabled={disabled}
                      onClick={() => setSelectedDate(ds)}
                      className="relative w-full aspect-square rounded-xl flex items-center justify-center text-sm font-semibold transition-all"
                      style={{
                        backgroundColor: isSelected ? '#0A4B4B' : 'transparent',
                        color: isSelected ? '#fff' : disabled ? '#c4c8b9' : '#1b1c1a',
                        textDecoration: isBooked ? 'line-through' : 'none',
                      }}
                    >
                      {day.getDate()}
                      {isToday && !isSelected && (
                        <span className="absolute bottom-1.5 w-1 h-1 rounded-full" style={{ backgroundColor: '#D4763A' }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Purpose */}
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#1b1c1a' }}>Purpose</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {purposes.map(p => (
                  <button
                    key={p.value}
                    onClick={() => setPurpose(p.value)}
                    className="rounded-xl p-4 flex flex-col items-center gap-2 transition-all border-2"
                    style={{
                      backgroundColor: purpose === p.value ? '#0A4B4B0a' : '#f6f3ee',
                      borderColor: purpose === p.value ? '#0A4B4B' : 'transparent',
                    }}
                  >
                    <span className="material-symbols-outlined text-2xl" style={{ color: purpose === p.value ? '#0A4B4B' : '#58605d' }}>{p.icon}</span>
                    <span className="text-sm font-semibold" style={{ color: purpose === p.value ? '#0A4B4B' : '#58605d' }}>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Room Info */}
          <div className="lg:col-span-2">
            {room && (
              <div className="rounded-2xl overflow-hidden sticky top-24" style={{ backgroundColor: '#f6f3ee' }}>
                <div className="h-44 overflow-hidden" style={{ backgroundColor: '#0A4B4B' }}>
                  {room.image_url ? (
                    <img src={room.image_url} alt={room.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-white/30" style={{ fontSize: '48px' }}>meeting_room</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-1" style={{ color: '#1b1c1a' }}>{room.name}</h3>
                  <div className="flex items-center gap-1.5 text-sm mb-4" style={{ color: '#58605d' }}>
                    <span className="material-symbols-outlined text-base">groups</span> {room.capacity} people capacity
                  </div>
                  {room.description && <p className="text-sm mb-4" style={{ color: '#58605d' }}>{room.description}</p>}

                  {/* Summary */}
                  {selectedDate && (
                    <div className="rounded-xl p-4 mb-4 space-y-2" style={{ backgroundColor: '#FAF7F2' }}>
                      <div className="flex justify-between text-sm">
                        <span style={{ color: '#58605d' }}>Date</span>
                        <span className="font-semibold" style={{ color: '#1b1c1a' }}>
                          {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      {purpose && (
                        <div className="flex justify-between text-sm">
                          <span style={{ color: '#58605d' }}>Purpose</span>
                          <span className="font-semibold" style={{ color: '#1b1c1a' }}>{purpose}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mt-6 px-5 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2" style={{ backgroundColor: '#ffdad6', color: '#ba1a1a' }}>
            <span className="material-symbols-outlined text-lg">error</span>{error}
          </div>
        )}
        {success && (
          <div className="mt-6 px-5 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2" style={{ backgroundColor: '#d4edda', color: '#155724' }}>
            <span className="material-symbols-outlined text-lg">check_circle</span>{success}
          </div>
        )}
      </main>

      {/* Sticky Bottom */}
      <div className="fixed bottom-0 left-0 w-full border-t backdrop-blur-md z-50" style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-5xl mx-auto px-8 py-5 flex items-center justify-between">
          <div>
            {selectedDate && (
              <div className="text-sm font-medium" style={{ color: '#58605d' }}>
                {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                {purpose && <span> · {purpose}</span>}
              </div>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!selectedDate || !purpose || submitting}
            className="px-12 py-3.5 rounded-xl font-bold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
            style={{ backgroundColor: '#D4763A' }}
          >
            {submitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  );
}
