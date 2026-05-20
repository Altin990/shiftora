import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Topbar from '../components/Topbar';
import AIReplacementModal from '../components/AIReplacementModal';
import { employees, shifts, replacements } from '../data/mockData';

const TODAY = 'Mon';

function fmt(h) {
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

function StatusBadge({ status }) {
  if (status === 'confirmed' || status === 'pending') {
    return (
      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30 shrink-0">
        Confirmed
      </span>
    );
  }
  if (status === 'late') {
    return (
      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 shrink-0">
        Late
      </span>
    );
  }
  return null;
}

export default function Dashboard() {
  const { addToast, location, setLocation } = useOutletContext();
  const [issuesOpen, setIssuesOpen] = useState(false);
  const [aiModal, setAiModal] = useState(null);

  const todayShifts = shifts
    .filter(s => s.day === TODAY)
    .sort((a, b) => a.start - b.start);

  const openCount = todayShifts.filter(s => s.status === 'open').length;
  const staffScheduled = new Set(
    todayShifts.filter(s => s.employeeId).map(s => s.employeeId)
  ).size;
  const laborToday = todayShifts
    .filter(s => s.employeeId)
    .reduce((acc, s) => {
      const emp = employees.find(e => e.id === s.employeeId);
      return acc + (emp ? (s.end - s.start) * emp.hourlyRate : 0);
    }, 0);

  const issues = todayShifts.filter(s => s.status === 'open' || s.status === 'late');

  const openFindCover = (shift) => {
    const rep = replacements.find(r =>
      r.day === shift.day && r.start === shift.start && r.role === shift.role
    );
    setAiModal({
      shift: { role: shift.role, day: shift.day, start: shift.start, end: shift.end, reason: 'Open shift', urgency: rep?.urgency || 'high' },
      candidates: rep?.candidates || [],
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Today" location={location} onLocation={setLocation} />

      <div className="p-4 space-y-4">
        {/* 3 stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className={`bg-[#111111] border rounded-xl px-3 py-4 text-center ${openCount > 0 ? 'border-[#ef4444]/50' : 'border-[#2a2a2a]'}`}>
            <p className="text-[10px] font-medium text-[#6b7280] mb-1.5">Open Shifts</p>
            <p className={`text-3xl font-bold ${openCount > 0 ? 'text-[#ef4444]' : 'text-[#e5e5e5]'}`}>{openCount}</p>
          </div>
          <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl px-3 py-4 text-center">
            <p className="text-[10px] font-medium text-[#6b7280] mb-1.5">Staff In</p>
            <p className="text-3xl font-bold text-[#e5e5e5]">
              {staffScheduled}
              <span className="text-sm font-normal text-[#6b7280]"> / {employees.length}</span>
            </p>
          </div>
          <div className="col-span-2 md:col-span-1 bg-[#111111] border border-[#2a2a2a] rounded-xl px-3 py-4 text-center">
            <p className="text-[10px] font-medium text-[#6b7280] mb-1.5">Labor Today</p>
            <p className="text-xl font-bold text-[#e5e5e5]">${laborToday}</p>
          </div>
        </div>

        {/* Today's shifts list */}
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[#2a2a2a]">
            <p className="text-sm font-semibold text-[#e5e5e5]">Today's Shifts</p>
          </div>
          <div className="divide-y divide-[#2a2a2a]/60">
            {todayShifts.map(shift => {
              const emp = employees.find(e => e.id === shift.employeeId);
              return (
                <div
                  key={shift.id}
                  className="flex items-center gap-3 px-4 py-3.5"
                  style={shift.status === 'open' ? {
                    background: 'rgba(239, 68, 68, 0.04)',
                    borderLeft: '2px solid rgba(239, 68, 68, 0.4)',
                  } : undefined}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    shift.status === 'open'
                      ? 'bg-[#ef4444]/10 text-[#ef4444]'
                      : 'bg-[#2563eb]/15 text-[#2563eb]'
                  }`}>
                    {emp ? emp.avatar : '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#e5e5e5]">
                      {emp ? emp.name : 'Open Shift'}
                    </p>
                    <p className="text-xs text-[#6b7280]">
                      {shift.role} · {fmt(shift.start)}–{fmt(shift.end)}
                    </p>
                  </div>
                  {shift.status === 'open' ? (
                    <button
                      onClick={() => openFindCover(shift)}
                      className="text-xs font-semibold px-3 py-1.5 bg-[#2563eb] text-white rounded-lg hover:bg-[#9585f9] transition-colors shrink-0"
                    >
                      Find Cover
                    </button>
                  ) : (
                    <StatusBadge status={shift.status} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Issues — only shown when needed */}
        {issues.length > 0 && (
          <div className={`bg-[#111111] border rounded-xl overflow-hidden ${issuesOpen ? 'border-[#f59e0b]/40' : 'border-[#2a2a2a]'}`}>
            <button
              onClick={() => setIssuesOpen(o => !o)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left"
            >
              <span className="text-sm font-semibold text-[#fbbf24]">
                ⚠️ {issues.length} issue{issues.length !== 1 ? 's' : ''} need attention
              </span>
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="#f59e0b" strokeWidth="2"
                className={`transition-transform shrink-0 ${issuesOpen ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {issuesOpen && (
              <div className="border-t border-[#2a2a2a] divide-y divide-[#2a2a2a]/50">
                {issues.map(shift => {
                  const emp = employees.find(e => e.id === shift.employeeId);
                  return (
                    <div key={shift.id} className="flex items-center gap-3 px-4 py-3">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${shift.status === 'late' ? 'bg-[#f59e0b]' : 'bg-[#ef4444]'}`} />
                      <p className="text-sm text-[#e5e5e5] flex-1">
                        {shift.status === 'late'
                          ? `${emp?.name} running late — ${shift.role}, ${fmt(shift.start)} shift`
                          : `No cover — ${shift.role} ${fmt(shift.start)}–${fmt(shift.end)}`}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {aiModal && (
        <AIReplacementModal
          shift={aiModal.shift}
          candidates={aiModal.candidates}
          onClose={() => setAiModal(null)}
          onToast={addToast}
        />
      )}
    </div>
  );
}
