import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/client';

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    blockNumber: 'Block-11',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authApi.register(form);
      navigate(`/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl px-5 py-4 text-[15px] border-0 outline-none transition-all duration-200 placeholder:opacity-40";

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Left Panel - Form */}
      <div className="w-full lg:w-[52%] flex flex-col py-8 px-8 sm:px-16 lg:px-24 overflow-y-auto">
        <div className="w-full max-w-md mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <button
              onClick={() => navigate('/login')}
              className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5"
            >
              <span className="material-symbols-outlined" style={{ color: '#003333' }}>arrow_back</span>
            </button>
            <span className="font-bold tracking-tight" style={{ color: '#003333' }}>Create Account</span>
            <div className="w-10" />
          </div>

          {/* Progress */}
          <div className="flex gap-2 mb-12">
            <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#0A4B4B' }} />
            <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#e5e2dd' }} />
            <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#e5e2dd' }} />
          </div>

          {/* Hero */}
          <div className="mb-10">
            <h2 className="text-[2.5rem] font-extrabold tracking-tight leading-[1.1] mb-3" style={{ color: '#003333' }}>
              Join your<br />community
            </h2>
            <p style={{ color: '#58605d' }} className="text-base leading-relaxed">
              Complete your profile to access all resident services at Block-11.
            </p>
          </div>

          {error && (
            <div className="mb-6 px-5 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2" style={{ backgroundColor: '#ffdad6', color: '#ba1a1a' }}>
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2 ml-0.5" style={{ color: '#58605d' }}>
                  Full Name
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className={inputClass}
                  style={{ backgroundColor: '#e5e2dd', color: '#1b1c1a' }}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2 ml-0.5" style={{ color: '#58605d' }}>
                  Username
                </label>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  placeholder="Choose a username"
                  className={inputClass}
                  style={{ backgroundColor: '#e5e2dd', color: '#1b1c1a' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2 ml-0.5" style={{ color: '#58605d' }}>
                Email Address
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className={inputClass}
                style={{ backgroundColor: '#e5e2dd', color: '#1b1c1a' }}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2 ml-0.5" style={{ color: '#58605d' }}>
                Residential Block
              </label>
              <div className="relative">
                <input
                  readOnly
                  value="Block-11"
                  className="w-full rounded-xl px-5 py-4 text-[15px] border-0 outline-none cursor-not-allowed font-semibold"
                  style={{ backgroundColor: 'rgba(217,225,222,0.3)', color: '#003333' }}
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'rgba(0,51,51,0.35)' }}>
                  lock
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2 ml-0.5" style={{ color: '#58605d' }}>
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Create a strong password"
                  className={`${inputClass} pr-12`}
                  style={{ backgroundColor: '#e5e2dd', color: '#1b1c1a' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors hover:opacity-70"
                  style={{ color: '#58605d' }}
                >
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full font-bold py-4 rounded-xl text-lg text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 mt-2 shadow-sm"
              style={{ backgroundColor: '#D4763A' }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-10 text-center text-sm" style={{ color: '#58605d' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-bold hover:opacity-80 transition-opacity ml-1" style={{ color: '#003333' }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="hidden lg:flex lg:w-[48%] items-center justify-center relative m-4 ml-0 rounded-3xl overflow-hidden" style={{ backgroundColor: '#0A4B4B' }}>
        <div className="text-center px-16">
          <div className="w-20 h-20 rounded-2xl mx-auto mb-8 flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
            <span className="material-symbols-outlined text-white text-4xl">apartment</span>
          </div>
          <h3 className="text-white text-3xl font-extrabold tracking-tight mb-4">
            Block-11 Community
          </h3>
          <p className="text-white/60 leading-relaxed max-w-sm mx-auto">
            Join a vibrant residential community with premium shared spaces and seamless booking.
          </p>
          <div className="flex justify-center gap-8 mt-12">
            {[{ icon: 'wifi', label: 'WiFi' }, { icon: 'ac_unit', label: 'AC' }, { icon: 'videocam', label: 'Projector' }].map(a => (
              <div key={a.label} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                  <span className="material-symbols-outlined text-white/80">{a.icon}</span>
                </div>
                <span className="text-white/50 text-[10px] font-bold uppercase tracking-widest">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
