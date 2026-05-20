import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function ManagerLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login({ role: 'manager', name: 'Tom Bergman', authed: true });
      navigate('/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4">
      <div className="flex items-center gap-2.5 mb-8">
        <img src="/shiftora-logo.png" alt="Shiftora" className="w-9 h-9 object-contain" />
        <span className="text-[#e5e5e5] font-bold text-xl tracking-tight">Shiftora</span>
      </div>

      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-[#e5e5e5] mb-1 text-center">Manager Portal</h1>
        <p className="text-[#6b7280] text-sm text-center mb-8">Sign in to continue</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="manager@shiftora.com"
              required
              className="w-full h-12 bg-[#111111] border border-[#2a2a2a] rounded-xl px-4 text-[#e5e5e5] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[#2563eb]/60 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full h-12 bg-[#111111] border border-[#2a2a2a] rounded-xl px-4 text-[#e5e5e5] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[#2563eb]/60 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-[#2563eb] hover:bg-[#9585f9] disabled:opacity-60 text-white font-semibold rounded-xl transition-colors mt-2"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 text-center space-y-3">
          <p className="text-xs text-[#3a3a3a]">Demo mode — enter anything to sign in</p>
          <Link to="/" className="text-sm text-[#6b7280] hover:text-[#e5e5e5] transition-colors">
            ← Back to portal selection
          </Link>
        </div>
      </div>
    </div>
  );
}