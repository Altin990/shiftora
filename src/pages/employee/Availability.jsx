import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEKS = [
  { label: 'This week',  key: 'w1' },
  { label: 'Next week',  key: 'w2' },
];
const STATES = ['unavailable', 'available', 'preferred'];
const TIME_OPTS = ['Any time', 'Morning only', 'Evening only'];

const cycle = (current) => STATES[(STATES.indexOf(current || 'unavailable') + 1) % STATES.length];

const INITIAL = {
  'w1-Mon': 'available', 'w1-Tue': 'available', 'w1-Wed': 'unavailable',
  'w1-Thu': 'preferred', 'w1-Fri': 'available',  'w1-Sat': 'unavailable', 'w1-Sun': 'unavailable',
  'w2-Mon': 'available', 'w2-Tue': 'available',  'w2-Wed': 'available',
  'w2-Thu': 'unavailable','w2-Fri': 'preferred', 'w2-Sat': 'unavailable', 'w2-Sun': 'unavailable',
};

const DAY_STYLE = {
  unavailable: { pill: 'bg-[#1a1a1a] border-[#2a2a2a] text-[#4a4a4a]', label: '' },
  available:   { pill: 'bg-[#22c55e]/10 border-[#22c55e]/40 text-[#22c55e]', label: '' },
  preferred:   { pill: 'bg-[#2563eb]/10 border-[#2563eb]/60 text-[#2563eb]', label: '★' },
};

export default function Availability() {
  const { addToast } = useOutletContext();
  const [avail, setAvail] = useState(INITIAL);
  const [timePref, setTimePref] = useState({});

  const toggle = (key) => setAvail(a => ({ ...a, [key]: cycle(a[key]) }));

  const save = () => addToast('Availability updated — your manager can see this', 'success');

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-6">
      <div className="px-4 pt-12 pb-6">
        <h1 className="text-xl font-bold text-[#e5e5e5]">Set your availability</h1>
        <p className="text-sm text-[#6b7280] mt-1">Let your manager know when you can work</p>
      </div>

      <div className="px-4 space-y-6">
        {WEEKS.map(({ label, key }) => (
          <div key={key} className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-4">
            <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-3">{label}</p>
            <div className="flex gap-1.5 mb-4">
              {DAYS.map(day => {
                const k = `${key}-${day}`;
                const state = avail[k] || 'unavailable';
                const { pill, label: badge } = DAY_STYLE[state];
                return (
                  <button
                    key={day}
                    onClick={() => toggle(k)}
                    className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-xl border text-[10px] font-semibold transition-all ${pill}`}
                  >
                    <span>{day}</span>
                    {badge && <span className="text-[8px]">{badge}</span>}
                  </button>
                );
              })}
            </div>

            {/* Time preference for available/preferred days */}
            <div className="space-y-1.5">
              {DAYS.map(day => {
                const k = `${key}-${day}`;
                const state = avail[k] || 'unavailable';
                if (state === 'unavailable') return null;
                const pref = timePref[k] || 'Any time';
                return (
                  <div key={day} className="flex items-center justify-between">
                    <span className="text-xs text-[#6b7280] w-8">{day}</span>
                    <div className="flex gap-1 flex-1 justify-end">
                      {TIME_OPTS.map(opt => (
                        <button
                          key={opt}
                          onClick={() => setTimePref(p => ({ ...p, [k]: opt }))}
                          className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all ${
                            pref === opt
                              ? 'bg-[#2563eb]/15 border-[#2563eb]/50 text-[#2563eb]'
                              : 'bg-[#1a1a1a] border-[#2a2a2a] text-[#6b7280] hover:border-[#3a3a3a]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="flex gap-2 pt-1 text-[11px] text-[#6b7280] px-1">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#22c55e]/20 border border-[#22c55e]/40 inline-block" /> Available
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#2563eb]/15 border border-[#2563eb]/50 inline-block" /> Preferred
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#1a1a1a] border border-[#2a2a2a] inline-block" /> Unavailable
          </span>
        </div>

        <button
          onClick={save}
          className="w-full h-12 bg-[#2563eb] hover:bg-[#9585f9] text-white font-semibold rounded-xl transition-colors"
        >
          Save availability
        </button>
      </div>
    </div>
  );
}
