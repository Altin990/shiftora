import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

const SHIFTS = [
  { id: 'a1', day: 'Mon', date: '19 May', start: '8:00', end: '16:00', role: 'Server', earnings: 144, hours: 8, status: 'confirmed', location: 'Ravintola Aalto · Downtown', break: '30 min' },
  { id: 'a2', day: 'Wed', date: '21 May', start: '10:00', end: '18:00', role: 'Server', earnings: 144, hours: 8, status: 'pending',   location: 'Ravintola Aalto · Downtown', break: '30 min' },
  { id: 'a3', day: 'Thu', date: '22 May', start: '16:00', end: '23:00', role: 'Server', earnings: 154, hours: 7, status: 'pending',   location: 'Ravintola Aalto · Downtown', break: '30 min' },
  { id: 'a4', day: 'Sat', date: '24 May', start: '8:00',  end: '16:00', role: 'Server', earnings: 144, hours: 8, status: 'confirmed', location: 'Ravintola Aalto · Downtown', break: '30 min' },
];

const BADGE = {
  confirmed: 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30',
  pending:   'bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30',
  cantmake:  'bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/30',
  swap:      'bg-[#2563eb]/10 text-[#2563eb] border border-[#2563eb]/30',
};
const BADGE_LABEL = {
  confirmed: 'Confirmed',
  pending:   'Pending',
  cantmake:  "Can't make it",
  swap:      'Swap requested',
};

const REASONS = [
  { icon: '🤒', label: 'Sick' },
  { icon: '👤', label: 'Personal' },
  { icon: '📝', label: 'Other' },
];

const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

export default function MyShifts() {
  const { addToast } = useOutletContext();
  const [shifts, setShifts] = useState(SHIFTS);
  const [expanded, setExpanded] = useState(null);
  const [sheet, setSheet] = useState(null);
  const [reason, setReason] = useState(null);
  const [note, setNote] = useState('');

  const openSheet = (id) => { setSheet(id); setExpanded(null); };
  const closeSheet = () => { setSheet(null); setReason(null); setNote(''); };

  const sendCantMake = () => {
    setShifts(s => s.map(sh => sh.id === sheet ? { ...sh, status: 'cantmake' } : sh));
    closeSheet();
    addToast('Your manager has been notified', 'success');
  };

  const requestSwap = (id) => {
    setShifts(s => s.map(sh => sh.id === id ? { ...sh, status: 'swap' } : sh));
    setExpanded(null);
    addToast('Swap request sent to manager', 'info');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="px-4 pt-12 pb-4">
        <h1 className="text-2xl font-bold text-[#e5e5e5]">Hey Anna 👋</h1>
        <p className="text-sm text-[#6b7280] mt-0.5">{today}</p>
      </div>

      <div className="px-4 space-y-2 pb-6">
        {shifts.map(shift => {
          const isOpen = expanded === shift.id;
          return (
            <div key={shift.id} className="bg-[#111111] border border-[#2a2a2a] rounded-2xl overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : shift.id)}
                className="w-full flex items-center gap-3 px-4 py-4 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-[#2563eb]">{shift.day}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#e5e5e5]">{shift.start} – {shift.end}</p>
                  <p className="text-xs text-[#6b7280]">{shift.role} · €{shift.earnings}</p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${BADGE[shift.status]}`}>
                  {BADGE_LABEL[shift.status]}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[#2a2a2a] px-4 py-4 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                      {shift.location}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {shift.start} – {shift.end} · {shift.hours}h · {shift.break} break
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => requestSwap(shift.id)}
                      className="flex-1 h-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-sm font-medium text-[#e5e5e5] hover:border-[#2563eb]/40 transition-colors"
                    >
                      Request swap
                    </button>
                    <button
                      onClick={() => openSheet(shift.id)}
                      className="flex-1 h-10 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-xl text-sm font-medium text-[#ef4444] hover:bg-[#ef4444]/15 transition-colors"
                    >
                      Can't make it
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {sheet && (
        <>
          <div className="fixed inset-0 bg-black/60 z-40" onClick={closeSheet} />
          <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center">
            <div className="w-full max-w-[430px] bg-[#111111] border-t border-[#2a2a2a] rounded-t-3xl px-4 pt-5 pb-10 animate-slide-up">
              <div className="w-10 h-1 bg-[#3a3a3a] rounded-full mx-auto mb-5" />
              <h3 className="text-base font-semibold text-[#e5e5e5] mb-4">Why can't you make it?</h3>
              <div className="flex gap-2 mb-4">
                {REASONS.map(r => (
                  <button
                    key={r.label}
                    onClick={() => setReason(r.label)}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-4 rounded-2xl border transition-all ${
                      reason === r.label
                        ? 'border-[#2563eb] bg-[#2563eb]/10'
                        : 'border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#3a3a3a]'
                    }`}
                  >
                    <span className="text-2xl">{r.icon}</span>
                    <span className="text-xs font-medium text-[#e5e5e5]">{r.label}</span>
                  </button>
                ))}
              </div>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Add a note (optional)"
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-[#e5e5e5] placeholder-[#3a3a3a] focus:outline-none focus:border-[#2563eb]/40 resize-none h-20 mb-4"
              />
              <button
                onClick={sendCantMake}
                disabled={!reason}
                className="w-full h-12 bg-[#2563eb] hover:bg-[#9585f9] disabled:opacity-40 text-white font-semibold rounded-xl transition-colors"
              >
                Send to manager
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
