import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.login({ username, password });
      login(data.token, data.user);
      navigate('/rules');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Left Panel - Form */}
      <div className="w-full lg:w-[52%] flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="w-full max-w-md mx-auto">
          {/* Brand */}
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#0A4B4B' }}>
              <span className="material-symbols-outlined text-white text-2xl">domain</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight leading-none" style={{ color: '#0A4B4B' }}>Block-11</h1>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] mt-0.5" style={{ color: '#58605d' }}>
                Community Room Booking
              </p>
            </div>
          </div>

          {/* Welcome */}
          <div className="mb-10">
            <h2 className="text-[2.75rem] font-extrabold tracking-tight leading-[1.1] mb-3" style={{ color: '#1b1c1a' }}>
              Welcome back
            </h2>
            <p className="text-lg" style={{ color: '#58605d' }}>Sign in to manage your bookings</p>
          </div>

          {error && (
            <div className="mb-6 px-5 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2" style={{ backgroundColor: '#ffdad6', color: '#ba1a1a' }}>
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-0.5" style={{ color: '#58605d' }}>
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
                className="w-full rounded-xl px-5 py-4 text-[15px] border-0 outline-none transition-all duration-200 placeholder:opacity-40"
                style={{ backgroundColor: '#e5e2dd', color: '#1b1c1a' }}
                onFocus={e => e.target.style.boxShadow = '0 0 0 3px rgba(10,75,75,0.15)'}
                onBlur={e => e.target.style.boxShadow = 'none'}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-0.5" style={{ color: '#58605d' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-xl px-5 py-4 text-[15px] border-0 outline-none transition-all duration-200 placeholder:opacity-40"
                style={{ backgroundColor: '#e5e2dd', color: '#1b1c1a' }}
                onFocus={e => e.target.style.boxShadow = '0 0 0 3px rgba(10,75,75,0.15)'}
                onBlur={e => e.target.style.boxShadow = 'none'}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full font-bold py-4 rounded-xl text-lg text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 mt-3 shadow-sm"
              style={{ backgroundColor: '#D4763A' }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4">
            <Link
              to="/register"
              className="block w-full text-center font-semibold py-4 rounded-xl border-2 transition-all hover:brightness-95"
              style={{ borderColor: 'rgba(10,75,75,0.12)', color: '#0A4B4B', backgroundColor: 'transparent' }}
            >
              Create an Account
            </Link>
          </div>

          <p className="mt-16 text-center text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(88,96,93,0.35)' }}>
            &copy; 2024 Residential Hospitality Group
          </p>
        </div>
      </div>

      {/* Right Panel - Visual (hidden on mobile) */}
      <div className="hidden lg:block lg:w-[48%] relative m-4 ml-0 rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
          alt="Modern Community Space"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(10,75,75,0.75) 0%, rgba(0,51,51,0.55) 100%)' }} />
        <div className="absolute bottom-16 left-16 right-16">
          <p className="text-white/50 text-[11px] font-bold uppercase tracking-[0.35em] mb-5">Your Space, Curated</p>
          <h3 className="text-white text-4xl font-extrabold tracking-tight leading-[1.15] mb-5">
            Premium Community<br />Living Experience
          </h3>
          <p className="text-white/60 text-base leading-relaxed max-w-lg">
            Reserve the Common Room for celebrations, meetings, movie nights, and more. 
            Your community, your schedule.
          </p>
        </div>
      </div>
    </div>
  );
}
