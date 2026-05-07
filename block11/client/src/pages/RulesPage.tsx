import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { rulesApi } from '../api/client';

const rules = [
  { title: 'Advance Booking', text: 'All amenity spaces must be reserved at least 24 hours in advance through the resident portal.', icon: 'calendar_today' },
  { title: 'Respect Shared Spaces', text: 'Please return all equipment to its original location and ensure the space is clean for the next resident.', icon: 'cleaning_services' },
  { title: 'Guest Policy', text: 'A maximum of two guests per resident are permitted in common areas at any given time.', icon: 'group' },
  { title: 'Noise Levels', text: 'Maintain a peaceful environment. Quiet hours are strictly enforced between 10:00 PM and 8:00 AM.', icon: 'volume_off' },
  { title: 'Equipment Care', text: "Report any damaged or malfunctioning equipment immediately via the 'Maintenance' tab.", icon: 'build' },
  { title: 'Safety & Security', text: 'Do not prop open secure doors. Always use your resident keycard for entry and exit.', icon: 'shield' },
  { title: 'Waste Management', text: 'Dispose of all refuse in the designated recycling and waste bins provided in each amenity zone.', icon: 'delete' },
  { title: 'Attire Requirements', text: 'Appropriate fitness or casual attire must be worn in the wellness and social lounges at all times.', icon: 'checkroom' },
];

export default function RulesPage() {
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { acceptRules } = useAuth();

  const handleAccept = async () => {
    setLoading(true); setError('');
    try {
      const data = await rulesApi.accept();
      acceptRules(data.token);
      navigate('/home');
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-5xl mx-auto flex items-center gap-4 px-8 py-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5">
            <span className="material-symbols-outlined" style={{ color: '#0A4B4B' }}>arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight" style={{ color: '#0A4B4B' }}>Community Guidelines</h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-8 pt-12 pb-40">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-extrabold tracking-tight leading-[1.15] mb-4" style={{ color: '#1b1c1a' }}>
            Please review our community guidelines before booking
          </h2>
          <p className="text-lg leading-relaxed mb-12" style={{ color: '#58605d' }}>
            To maintain the comfort of our shared spaces, we ask all residents to adhere to these standards.
          </p>
        </div>

        {error && (
          <div className="mb-8 px-5 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2 max-w-3xl" style={{ backgroundColor: '#ffdad6', color: '#ba1a1a' }}>
            <span className="material-symbols-outlined text-lg">error</span>{error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {rules.map((rule, i) => (
            <div key={i} className="rounded-2xl p-6 flex gap-5 items-start transition-all hover:shadow-sm" style={{ backgroundColor: '#f6f3ee' }}>
              <div className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: '#0A4B4B' }}>
                <span className="material-symbols-outlined text-white text-lg">{rule.icon}</span>
              </div>
              <div>
                <h3 className="font-bold text-base mb-1" style={{ color: '#003333' }}>{rule.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#58605d' }}>{rule.text}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Sticky Bottom */}
      <div className="fixed bottom-0 left-0 w-full border-t backdrop-blur-md z-50" style={{ backgroundColor: 'rgba(250,247,242,0.95)', borderColor: 'rgba(196,200,185,0.3)' }}>
        <div className="max-w-5xl mx-auto px-8 py-5 flex flex-col sm:flex-row items-center gap-5">
          <label className="flex items-center cursor-pointer flex-1 min-w-0">
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              className="w-5 h-5 rounded border-2 accent-[#703100] cursor-pointer flex-shrink-0"
              style={{ borderColor: '#bfc8c8' }}
            />
            <span className="ml-3 text-sm font-medium" style={{ color: '#1b1c1a' }}>
              I have read and agree to the Community Guidelines
            </span>
          </label>
          <button
            onClick={handleAccept}
            disabled={!agreed || loading}
            className="px-12 py-3.5 rounded-xl font-bold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm whitespace-nowrap"
            style={{ backgroundColor: '#D4763A' }}
          >
            {loading ? 'Processing...' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
