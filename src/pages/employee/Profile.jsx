import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const WEEK_SHIFTS = [
  { day: 'Mon', time: '8:00–16:00', earnings: 144, status: 'confirmed' },
  { day: 'Wed', time: '10:00–18:00', earnings: 144, status: 'pending' },
  { day: 'Thu', time: '16:00–23:00', earnings: 154, status: 'pending' },
  { day: 'Sat', time: '8:00–16:00',  earnings: 144, status: 'confirmed' },
];

const STATUS_STYLE = {
  confirmed: 'text-[#22c55e]',
  pending:   'text-[#f59e0b]',
};

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-colors relative ${value ? 'bg-[#2563eb]' : 'bg-[#2a2a2a]'}`}
    >
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform"
        style={{ left: value ? '22px' : '2px' }}
      />
    </button>
  );
}

export default function Profile() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [lang, setLang] = useState('English');
  const [notifications, setNotifications] = useState(true);

  const handleSignOut = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-8">
      <div className="px-4 pt-12 pb-6 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-[#2563eb]/20 flex items-center justify-center mb-3">
          <span className="text-2xl font-bold text-[#2563eb]">AK</span>
        </div>
        <h2 className="text-xl font-bold text-[#e5e5e5]">Anna Korhonen</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Server · Downtown Café</p>
      </div>

      {/* Stats */}
      <div className="px-4 mb-5">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Hours this week', value: '32h' },
            { label: 'Earnings this week', value: '€586' },
            { label: 'Shifts confirmed', value: '4' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[#111111] border border-[#2a2a2a] rounded-xl px-3 py-4 text-center">
              <p className="text-lg font-bold text-[#e5e5e5] mb-1">{value}</p>
              <p className="text-[10px] text-[#6b7280] leading-tight">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* This week summary */}
      <div className="px-4 mb-5">
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[#2a2a2a]">
            <p className="text-sm font-semibold text-[#e5e5e5]">This week's summary</p>
          </div>
          <div className="divide-y divide-[#2a2a2a]/50">
            {WEEK_SHIFTS.map(s => (
              <div key={s.day} className="flex items-center px-4 py-3 gap-3">
                <span className="w-8 text-xs font-bold text-[#6b7280]">{s.day}</span>
                <span className="flex-1 text-sm text-[#e5e5e5]">{s.time}</span>
                <span className="text-sm text-[#2563eb] font-medium">€{s.earnings}</span>
                <span className={`text-xs font-medium ${STATUS_STYLE[s.status]}`}>
                  {s.status === 'confirmed' ? '✓' : '·'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="px-4 mb-5">
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl overflow-hidden divide-y divide-[#2a2a2a]">
          <div className="flex items-center justify-between px-4 py-4">
            <span className="text-sm text-[#e5e5e5]">Language</span>
            <div className="flex gap-1 bg-[#1a1a1a] rounded-lg p-1">
              {['Finnish', 'English'].map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    lang === l ? 'bg-[#2563eb] text-white' : 'text-[#6b7280] hover:text-[#e5e5e5]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-4">
            <span className="text-sm text-[#e5e5e5]">Notifications</span>
            <Toggle value={notifications} onChange={setNotifications} />
          </div>
          <div className="flex items-center justify-between px-4 py-4">
            <span className="text-sm text-[#e5e5e5]">WhatsApp</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
              <span className="text-xs text-[#6b7280]">+358 40 123 4567</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="px-4 flex flex-col items-center gap-3">
        <button
          onClick={() => navigate('/manager/login')}
          className="text-sm text-[#6b7280] hover:text-[#e5e5e5] transition-colors"
        >
          Switch to Manager Portal
        </button>
        <button
          onClick={handleSignOut}
          className="text-sm text-[#ef4444] hover:text-[#f87171] transition-colors font-medium"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
