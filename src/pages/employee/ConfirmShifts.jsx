import { useState, useRef, useCallback } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

const CARDS = [
  { id: 'c1', day: 'Wednesday', date: '21 May', start: '10:00', end: '18:00', role: 'Server', location: 'Ravintola Aalto · Downtown', earnings: 144, hours: 8 },
  { id: 'c2', day: 'Thursday',  date: '22 May', start: '16:00', end: '23:00', role: 'Server', location: 'Ravintola Aalto · Downtown', earnings: 154, hours: 7 },
];

const REASONS = [
  { icon: '🤒', label: 'Sick' },
  { icon: '👤', label: 'Personal' },
  { icon: '📝', label: 'Other' },
];

export default function ConfirmShifts() {
  const { addToast } = useOutletContext();
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [decisions, setDecisions] = useState({});
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState(null);
  const [pendingDecline, setPendingDecline] = useState(null);
  const [declineReason, setDeclineReason] = useState(null);
  const [declineNote, setDeclineNote] = useState('');
  const startX = useRef(0);
  const cardRef = useRef(null);

  const isDone = currentIdx >= CARDS.length;
  const confirmed = Object.values(decisions).filter(d => d === 'right').length;
  const flagged = Object.values(decisions).filter(d => d === 'left').length;

  const decide = useCallback((dir) => {
    if (leaving) return;
    setLeaving(dir);
    setTimeout(() => {
      const card = CARDS[currentIdx];
      setDecisions(d => ({ ...d, [card.id]: dir }));
      setCurrentIdx(i => i + 1);
      setDragX(0);
      setLeaving(null);
      if (dir === 'left') {
        setPendingDecline(card);
        setDeclineReason(null);
        setDeclineNote('');
      }
    }, 380);
  }, [currentIdx, leaving]);

  const onPointerDown = (e) => {
    if (leaving) return;
    setDragging(true);
    startX.current = e.clientX;
    cardRef.current?.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    setDragX(e.clientX - startX.current);
  };
  const onPointerUp = () => {
    setDragging(false);
    if (Math.abs(dragX) > 80) {
      decide(dragX > 0 ? 'right' : 'left');
    } else {
      setDragX(0);
    }
  };

  const sendDecline = () => {
    setPendingDecline(null);
    addToast('Your manager has been notified', 'success');
  };

  if (isDone) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#22c55e]/10 flex items-center justify-center mb-5">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5"/>
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#e5e5e5] mb-2">You're all set!</h2>
        <p className="text-sm text-[#6b7280] mb-1">
          {confirmed} confirmed · {flagged} flagged
        </p>
        {flagged > 0 && (
          <p className="text-xs text-[#6b7280] mb-8">
            Your manager has been notified about flagged shifts.
          </p>
        )}
        {flagged === 0 && <div className="mb-8" />}
        <button
          onClick={() => navigate('/employee')}
          className="flex items-center gap-2 text-sm font-semibold text-[#2563eb] hover:text-[#9585f9] transition-colors"
        >
          View my shifts
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    );
  }

  const currentCard = CARDS[currentIdx];
  const nextCard = CARDS[currentIdx + 1];

  const translateX = leaving === 'right' ? 520 : leaving === 'left' ? -520 : dragX;
  const rotate = (leaving ? (leaving === 'right' ? 1 : -1) : (dragX > 0 ? 1 : -1)) * Math.min(Math.abs(leaving ? 20 : dragX * 0.06), 20);
  const overlayRight = dragX > 20 ? Math.min((dragX - 20) / 60, 1) : 0;
  const overlayLeft  = dragX < -20 ? Math.min((-dragX - 20) / 60, 1) : 0;
  const pending = CARDS.length - currentIdx;

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      <div className="px-4 pt-12 pb-2 flex items-center justify-between">
        <h1 className="text-xl font-bold text-[#e5e5e5]">Confirm Shifts</h1>
        <span className="text-xs bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 px-2.5 py-1 rounded-full font-medium">
          {pending} pending
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-4">
        <div className="relative w-full" style={{ height: 420 }}>
          {/* Next card (behind) */}
          {nextCard && (
            <div
              className="absolute inset-x-0 bg-[#111111] border border-[#2a2a2a] rounded-3xl overflow-hidden"
              style={{
                top: 10,
                bottom: -10,
                transform: 'scale(0.96)',
                transformOrigin: 'bottom center',
                zIndex: 1,
              }}
            />
          )}

          {/* Current card */}
          <div
            ref={cardRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { setDragging(false); setDragX(0); }}
            className="absolute inset-0 bg-[#111111] border border-[#2a2a2a] rounded-3xl overflow-hidden select-none"
            style={{
              zIndex: 2,
              transform: `translateX(${translateX}px) rotate(${rotate}deg)`,
              transition: leaving
                ? 'transform 0.38s cubic-bezier(0.4,0,0.2,1), opacity 0.38s'
                : dragging ? 'none' : 'transform 0.18s ease',
              opacity: leaving ? 0 : 1,
              cursor: dragging ? 'grabbing' : 'grab',
              touchAction: 'none',
              willChange: 'transform',
            }}
          >
            {/* Confirm overlay */}
            {overlayRight > 0 && (
              <div className="absolute inset-0 bg-[#22c55e]/20 rounded-[inherit] flex items-center justify-center z-10 pointer-events-none"
                style={{ opacity: overlayRight }}>
                <span className="text-3xl font-black text-[#22c55e] tracking-wide">✓ Confirmed</span>
              </div>
            )}
            {/* Decline overlay */}
            {overlayLeft > 0 && (
              <div className="absolute inset-0 bg-[#ef4444]/20 rounded-[inherit] flex items-center justify-center z-10 pointer-events-none"
                style={{ opacity: overlayLeft }}>
                <span className="text-2xl font-black text-[#ef4444] tracking-wide">✗ Can't make it</span>
              </div>
            )}

            <div className="p-6 h-full flex flex-col">
              <div className="mb-auto">
                <p className="text-sm text-[#6b7280] font-medium mb-1">{currentCard.day} · {currentCard.date}</p>
                <p className="text-4xl font-black text-[#e5e5e5] mb-1 tracking-tight">
                  {currentCard.start} – {currentCard.end}
                </p>
                <p className="text-base text-[#6b7280] mb-6">{currentCard.role}</p>

                <p className="text-4xl font-black text-[#2563eb] mb-1">€{currentCard.earnings}</p>
                <p className="text-sm text-[#6b7280]">{currentCard.hours} hours</p>
              </div>

              <div className="border-t border-[#2a2a2a] pt-4">
                <div className="flex items-center gap-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span className="text-sm text-[#6b7280]">{currentCard.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-4 w-full mt-4 px-4">
          <button
            onClick={() => decide('left')}
            className="flex-1 h-14 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-2xl flex items-center justify-center text-[#ef4444] hover:bg-[#ef4444]/15 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <button
            onClick={() => decide('right')}
            className="flex-1 h-14 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-2xl flex items-center justify-center text-[#22c55e] hover:bg-[#22c55e]/15 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Decline bottom sheet */}
      {pendingDecline && (
        <>
          <div className="fixed inset-0 bg-black/60 z-40" onClick={() => { setPendingDecline(null); }} />
          <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center">
            <div className="w-full max-w-[430px] bg-[#111111] border-t border-[#2a2a2a] rounded-t-3xl px-4 pt-5 pb-10 animate-slide-up">
              <div className="w-10 h-1 bg-[#3a3a3a] rounded-full mx-auto mb-5" />
              <h3 className="text-base font-semibold text-[#e5e5e5] mb-1">Why can't you make it?</h3>
              <p className="text-xs text-[#6b7280] mb-4">{pendingDecline.day} · {pendingDecline.start}–{pendingDecline.end}</p>
              <div className="flex gap-2 mb-4">
                {REASONS.map(r => (
                  <button
                    key={r.label}
                    onClick={() => setDeclineReason(r.label)}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-4 rounded-2xl border transition-all ${
                      declineReason === r.label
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
                value={declineNote}
                onChange={e => setDeclineNote(e.target.value)}
                placeholder="Add a note (optional)"
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-[#e5e5e5] placeholder-[#3a3a3a] focus:outline-none focus:border-[#2563eb]/40 resize-none h-20 mb-4"
              />
              <button
                onClick={sendDecline}
                disabled={!declineReason}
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
