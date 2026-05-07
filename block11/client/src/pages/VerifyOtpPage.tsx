import { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../api/client';

export default function VerifyOtpPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => { inputRefs.current[0]?.focus(); }, []);

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newDigits = [...digits];
    for (let i = 0; i < pasted.length; i++) newDigits[i] = pasted[i];
    setDigits(newDigits);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const otp = digits.join('');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      const data = await authApi.verifyOtp({ email, otp });
      setSuccess(data.message);
      setTimeout(() => navigate('/login'), 1500);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  const handleResend = async () => {
    setError(''); setSuccess('');
    try {
      const data = await authApi.resendOtp({ email });
      setSuccess(data.message);
    } catch (err: any) { setError(err.message); }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Left Panel */}
      <div className="w-full lg:w-[52%] flex flex-col py-8 px-8 sm:px-16 lg:px-24">
        <div className="w-full max-w-md mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full transition-colors hover:bg-black/5">
              <span className="material-symbols-outlined" style={{ color: '#003333' }}>arrow_back</span>
            </button>
            <span className="font-bold tracking-tight" style={{ color: '#003333' }}>Verify Email</span>
            <div className="w-10" />
          </div>

          {/* Progress */}
          <div className="flex gap-2 mb-16">
            <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#0A4B4B' }} />
            <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#0A4B4B' }} />
            <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#e5e2dd' }} />
          </div>

          {/* Content */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mb-8" style={{ backgroundColor: '#f6f3ee' }}>
              <span className="material-symbols-outlined text-4xl filled" style={{ color: '#0A4B4B' }}>mail</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight mb-4" style={{ color: '#1b1c1a' }}>Check your email</h2>
            <p className="leading-relaxed mb-10 max-w-sm" style={{ color: '#58605d' }}>
              We sent a 6-digit code to <span className="font-semibold" style={{ color: '#1b1c1a' }}>{email}</span>
            </p>

            {success && (
              <div className="mb-6 px-5 py-3 rounded-xl text-sm font-medium w-full flex items-center gap-2" style={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}>
                <span className="material-symbols-outlined text-lg">check_circle</span>{success}
              </div>
            )}
            {error && (
              <div className="mb-6 px-5 py-3 rounded-xl text-sm font-medium w-full flex items-center gap-2" style={{ backgroundColor: '#ffdad6', color: '#ba1a1a' }}>
                <span className="material-symbols-outlined text-lg">error</span>{error}
              </div>
            )}

            <form onSubmit={handleVerify} className="w-full">
              <div className="flex gap-3 justify-center mb-10" onPaste={handlePaste}>
                {digits.map((digit, i) => (
                  <input
                    key={i}
                    ref={el => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleDigitChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    className="w-14 h-16 text-center text-2xl font-bold rounded-xl border-0 outline-none transition-all duration-200"
                    style={{ backgroundColor: '#e5e2dd', color: '#0A4B4B' }}
                    onFocus={e => e.target.style.boxShadow = '0 0 0 3px rgba(10,75,75,0.2)'}
                    onBlur={e => e.target.style.boxShadow = 'none'}
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full py-4 font-bold rounded-xl text-lg text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 mb-8 shadow-sm"
                style={{ backgroundColor: '#D4763A' }}
              >
                {loading ? 'Verifying...' : 'Verify Email'}
              </button>
            </form>

            <div className="flex flex-col items-center gap-2">
              <p className="text-sm font-medium" style={{ color: '#58605d' }}>Didn't receive a code?</p>
              <button
                onClick={handleResend}
                className="font-bold text-sm underline decoration-2 underline-offset-4 hover:opacity-80 transition-opacity"
                style={{ color: '#0A4B4B' }}
              >
                Resend Code
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="hidden lg:flex lg:w-[48%] items-center justify-center relative m-4 ml-0 rounded-3xl overflow-hidden" style={{ backgroundColor: '#0A4B4B' }}>
        <div className="text-center px-16">
          <div className="w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
            <span className="material-symbols-outlined text-white text-5xl">mark_email_read</span>
          </div>
          <h3 className="text-white text-3xl font-extrabold tracking-tight mb-4">Almost there!</h3>
          <p className="text-white/60 leading-relaxed max-w-sm mx-auto">
            Verify your email to complete registration and start booking the Common Room.
          </p>
        </div>
      </div>
    </div>
  );
}
