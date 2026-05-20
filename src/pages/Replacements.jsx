import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { replacements as mockReplacements } from '../data/mockData';

function fmt(h) {
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

const URGENCY = {
  high:   'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/30',
  medium: 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30',
  low:    'bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/30',
};

export default function Replacements() {
  const { addToast, location, setLocation } = useOutletContext();
  const [reps] = useState(
    mockReplacements.filter(r => r.status !== 'filled')
  );
  const [sent, setSent] = useState({});
  const [filledIds, setFilledIds] = useState(new Set());

  const sendOffer = (repId, candidate) => {
    setSent(s => ({ ...s, [`${repId}-${candidate.employeeId}`]: true }));
    addToast(`Offer sent to ${candidate.name}`, 'success');
  };

  const broadcast = (rep) => {
    const keys = {};
    rep.candidates.slice(0, 2).forEach(c => {
      keys[`${rep.id}-${c.employeeId}`] = true;
    });
    setSent(s => ({ ...s, ...keys }));
    setFilledIds(s => new Set([...s, rep.id]));
    addToast(`Broadcast sent to ${rep.candidates.slice(0, 2).length} staff`, 'success');
  };

  const markFilled = (id) => {
    setFilledIds(s => new Set([...s, id]));
    addToast('Shift marked as filled', 'success');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Cover Needed" location={location} onLocation={setLocation} />

      <div className="p-4 space-y-4">
        {reps.length === 0 ? (
          <div className="mt-20 text-center space-y-2">
            <p className="text-3xl">✅</p>
            <p className="text-sm font-semibold text-[#e5e5e5]">All shifts covered</p>
            <p className="text-xs text-[#6b7280]">Nothing needs attention right now</p>
          </div>
        ) : (
          reps.map(rep => (
            <div key={rep.id} className="bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden">
              {/* Who's missing + which shift */}
              <div className="px-4 pt-4 pb-3">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-sm font-semibold text-[#e5e5e5]">
                    {rep.requestedBy ? `${rep.requestedBy} absent` : `${rep.role} shift open`}
                  </p>
                  {filledIds.has(rep.id) ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/30">
                      ✓ Filled
                    </span>
                  ) : (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${URGENCY[rep.urgency]}`}>
                      {rep.urgency.toUpperCase()}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#6b7280]">
                  {rep.role} · {rep.day} {fmt(rep.start)}–{fmt(rep.end)}
                </p>
              </div>

              <div className="border-t border-[#2a2a2a]" />

              {/* Top 2 candidates */}
              <div className="px-4 py-3 space-y-2.5">
                {rep.candidates.slice(0, 2).map(c => {
                  const key = `${rep.id}-${c.employeeId}`;
                  const isSent = sent[key];
                  return (
                    <div key={c.employeeId} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center text-[#e5e5e5] text-xs font-bold shrink-0">
                        {c.name.split(' ').map(x => x[0]).join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#e5e5e5]">{c.name}</p>
                        <p className="text-xs text-[#6b7280]">{c.role}</p>
                      </div>
                      <button
                        disabled={isSent}
                        onClick={() => sendOffer(rep.id, c)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shrink-0 ${
                          isSent
                            ? 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30 cursor-default'
                            : 'bg-[#2563eb] text-white hover:bg-[#9585f9]'
                        }`}
                      >
                        {isSent ? 'Sent ✓' : 'Send'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              {!filledIds.has(rep.id) && (
                <div className="px-4 pb-4 flex items-center gap-4">
                  <button
                    onClick={() => broadcast(rep)}
                    className="px-4 py-2.5 text-sm font-semibold bg-[#2563eb] text-white rounded-lg hover:bg-[#9585f9] transition-colors"
                  >
                    Broadcast to all
                  </button>
                  <button
                    onClick={() => markFilled(rep.id)}
                    className="text-xs text-[#6b7280] hover:text-[#22c55e] transition-colors"
                  >
                    Mark as filled
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
