import { useState } from 'react';

function fmt(h) {
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

function ScoreBar({ score }) {
  const color =
    score >= 85 ? '#22c55e' :
    score >= 65 ? '#2563eb' :
    '#f59e0b';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="text-xs font-bold w-8 text-right" style={{ color }}>{score}%</span>
    </div>
  );
}

const RANK_STYLES = [
  'bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30',
  'bg-[#6b7280]/15 text-[#9ca3af] border border-[#6b7280]/30',
  'bg-[#92400e]/15 text-[#b45309] border border-[#92400e]/30',
];

export default function AIReplacementModal({ shift, candidates, onClose, onToast }) {
  const [sent, setSent] = useState([]);
  const [allSent, setAllSent] = useState(false);

  const sendOffer = name => {
    setSent(s => [...s, name]);
    onToast?.(`Offer sent to ${name} via WhatsApp`, 'success');
  };

  const sendAll = () => {
    const unsent = candidates.filter(c => !sent.includes(c.name));
    if (unsent.length === 0) return;
    unsent.forEach(c => sendOffer(c.name));
    setAllSent(true);
  };

  const allOffersSent = candidates.every(c => sent.includes(c.name));

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#111111] border border-[#2a2a2a] rounded-t-2xl md:rounded-2xl w-full md:max-w-lg shadow-2xl max-h-[90vh] flex flex-col">
        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1">
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-[#2a2a2a]">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#2563eb]/15 border border-[#2563eb]/30 rounded-md">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="#2563eb">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                  <span className="text-[10px] font-bold text-[#2563eb] tracking-wide">AI MATCH</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  shift.urgency === 'high'
                    ? 'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/30'
                    : shift.urgency === 'medium'
                    ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30'
                    : 'bg-[#2a2a2a] text-[#6b7280] border-[#3a3a3a]'
                }`}>
                  {(shift.urgency || 'open').toUpperCase()}
                </span>
              </div>
              <h2 className="text-base font-semibold text-[#e5e5e5]">
                {shift.role} — {shift.day} {fmt(shift.start)}–{fmt(shift.end)}
              </h2>
              {shift.requestedBy && (
                <p className="text-xs text-[#6b7280] mt-0.5">
                  {shift.requestedBy} · {shift.reason}
                </p>
              )}
              {!shift.requestedBy && (
                <p className="text-xs text-[#6b7280] mt-0.5">Open shift · {shift.reason || 'Needs coverage'}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="ml-4 text-[#6b7280] hover:text-[#e5e5e5] transition-colors shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Candidates */}
        <div className="px-6 py-4 space-y-3">
          <p className="text-xs font-semibold text-[#6b7280] mb-4">Top Candidates — Ranked by AI</p>


          {candidates.map((c, i) => {
            const isSent = sent.includes(c.name);
            return (
              <div
                key={c.employeeId}
                className={`rounded-xl border p-4 transition-all ${
                  isSent ? 'border-[#22c55e]/30 bg-[#22c55e]/5' : 'border-[#2a2a2a] bg-[#1a1a1a]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Rank */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${RANK_STYLES[i] || RANK_STYLES[2]}`}>
                    {i + 1}
                  </div>

                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-[#2563eb]/20 flex items-center justify-center text-[#2563eb] text-xs font-bold shrink-0">
                    {c.name.split(' ').map(x => x[0]).join('')}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-[#e5e5e5] truncate">{c.name}</span>
                      {isSent && (
                        <span className="text-[10px] font-bold text-[#22c55e] bg-[#22c55e]/10 border border-[#22c55e]/30 px-2 py-0.5 rounded-full shrink-0">
                          SENT ✓
                        </span>
                      )}
                    </div>

                    {/* Role + distance */}
                    <div className="flex items-center gap-3 text-xs text-[#6b7280] mb-2">
                      <span>{c.role}</span>
                      <span className="flex items-center gap-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                        {c.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        {c.acceptRate}% accept rate
                      </span>
                    </div>

                    {/* Score bar */}
                    <ScoreBar score={c.score} />

                    {/* Reason */}
                    <p className="text-[11px] text-[#6b7280] mt-1.5 italic">{c.reason}</p>
                  </div>

                  {/* Send button */}
                  <div className="shrink-0 mt-1">
                    <button
                      disabled={isSent}
                      onClick={() => sendOffer(c.name)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        isSent
                          ? 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30 cursor-default'
                          : 'bg-[#2563eb] text-white hover:bg-[#9585f9]'
                      }`}
                    >
                      {isSent ? 'Sent' : 'Send Offer'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        </div>

        {/* Footer — pinned outside scroll area */}
        <div className="px-6 py-4 flex gap-3 border-t border-[#2a2a2a] shrink-0">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm font-medium bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#6b7280] hover:text-[#e5e5e5] transition-colors"
          >
            Close
          </button>
          <button
            disabled={allOffersSent}
            onClick={sendAll}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
              allOffersSent
                ? 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30 cursor-default'
                : 'bg-[#2563eb] text-white hover:bg-[#9585f9]'
            }`}
          >
            {allOffersSent ? 'All Offers Sent ✓' : 'Send to All'}
          </button>
        </div>
      </div>
    </div>
  );
}
