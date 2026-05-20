import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import ToastContainer, { useToast } from '../components/Toast';

export default function EmployeeLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toasts } = useToast();
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const refs = [useRef(), useRef(), useRef(), useRef()];

  const handleSendCode = (e) => {
    e.preventDefault();
    if (!phone) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep('otp'); }, 800);
  };

  const handleOtpChange = (idx, val) => {
    const v = val.replace(/\D/, '').slice(0, 1);
    const next = [...otp];
    next[idx] = v;
    setOtp(next);
    if (v && idx < 3) refs[idx + 1].current?.focus();
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      refs[idx - 1].current?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.join('').length < 4) return;
    setLoading(true);
    setTimeout(() => {
      login({ role: 'employee', name: 'Anna Korhonen', authed: true });
      navigate('/employee');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4">
      <div className="flex items-center gap-2.5 mb-8">
        <img src="/shiftora-logo.png" alt="Shiftora" className="w-9 h-9 object-contain" />
        <span className="text-[#e5e5e5] font-bold text-xl tracking-tight">Shiftora</span>
      </div>

      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-[#e5e5e5] mb-1 text-center">Employee Portal</h1>

        {step === 'phone' ? (
          <>
            <p className="text-[#6b7280] text-sm text-center mb-8">Enter your phone number to sign in</p>
            <form onSubmit={handleSendCode} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Phone number</label>
                <div className="flex h-12 bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden focus-within:border-[#2563eb]/60 transition-colors">
                  <div className="flex items-center gap-1.5 px-3 border-r border-[#2a2a2a] shrink-0">
                    <span className="text-base">🇫🇮</span>
                    <span className="text-sm text-[#6b7280]">+358</span>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="40 123 4567"
                    required
                    className="flex-1 bg-transparent px-3 text-[#e5e5e5] text-sm placeholder-[#3a3a3a] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-[#2563eb] hover:bg-[#9585f9] disabled:opacity-60 text-white font-semibold rounded-xl transition-colors"
              >
                {loading ? 'Sending…' : 'Send code'}
              </button>
            </form>
          </>
        ) : (
          <>
            <p className="text-[#6b7280] text-sm text-center mb-8">
              Code sent to +358 {phone}
            </p>
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="flex justify-center gap-3">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={refs[i]}
                    type="text"
                    inputMode="numeric"
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    maxLength={1}
                    autoFocus={i === 0}
                    className="w-14 h-14 bg-[#111111] border border-[#2a2a2a] rounded-xl text-center text-xl font-bold text-[#e5e5e5] focus:outline-none focus:border-[#2563eb]/60 transition-colors"
                  />
                ))}
              </div>
              <button
                type="submit"
                disabled={loading || otp.join('').length < 4}
                className="w-full h-12 bg-[#2563eb] hover:bg-[#9585f9] disabled:opacity-60 text-white font-semibold rounded-xl transition-colors"
              >
                {loading ? 'Verifying…' : 'Verify'}
              </button>
            </form>
            <button
              onClick={() => { setStep('phone'); setOtp(['', '', '', '']); }}
              className="w-full mt-3 text-sm text-[#6b7280] hover:text-[#e5e5e5] transition-colors py-2"
            >
              Try a different number
            </button>
          </>
        )}

        <div className="mt-6 text-center space-y-3">
          <p className="text-xs text-[#3a3a3a]">Demo mode — enter anything to sign in</p>
          <Link to="/" className="text-sm text-[#6b7280] hover:text-[#e5e5e5] transition-colors">
            ← Back to portal selection
          </Link>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}