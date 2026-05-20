import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { employees, shifts } from '../data/mockData';

function fmt(h) {
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

function empStatus(emp) {
  return emp.burnout >= 70 || emp.hoursThisWeek > 40 ? 'at_risk' : 'normal';
}

export default function Team() {
  const { addToast, location, setLocation } = useOutletContext();
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Team" location={location} onLocation={setLocation} />

      <div className="p-4">
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="divide-y divide-[#2a2a2a]/50">
            {employees.map(emp => {
              const isExpanded = expandedId === emp.id;
              const status = empStatus(emp);
              const empShifts = shifts.filter(s => s.employeeId === emp.id);

              return (
                <div key={emp.id}>
                  {/* Row */}
                  <div
                    className="flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-[#1a1a1a]/50 transition-colors"
                    onClick={() => setExpandedId(isExpanded ? null : emp.id)}
                  >
                    <div className="w-9 h-9 rounded-full bg-[#2563eb]/15 flex items-center justify-center text-[#2563eb] text-xs font-bold shrink-0">
                      {emp.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#e5e5e5]">{emp.name}</p>
                      <p className="text-xs text-[#6b7280]">{emp.role} · {emp.hoursThisWeek}h this week</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${
                      status === 'at_risk'
                        ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30'
                        : 'bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/30'
                    }`}>
                      {status === 'at_risk' ? 'At risk' : 'Normal'}
                    </span>
                    <svg
                      width="14" height="14" viewBox="0 0 24 24"
                      fill="none" stroke="#6b7280" strokeWidth="2"
                      className={`transition-transform shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                    >
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>

                  {/* Expanded */}
                  {isExpanded && (
                    <div className="border-t border-[#2a2a2a]/50 bg-[#0a0a0a]/40 px-4 py-4">
                      <p className="text-xs font-semibold text-[#6b7280] mb-2.5">This week's shifts</p>
                      {empShifts.length === 0 ? (
                        <p className="text-xs text-[#6b7280] mb-4">No shifts scheduled</p>
                      ) : (
                        <div className="space-y-1.5 mb-4">
                          {empShifts.map(s => (
                            <p key={s.id} className="text-xs text-[#e5e5e5]">
                              <span className="text-[#6b7280] w-8 inline-block">{s.day}</span>
                              {' '}{fmt(s.start)}–{fmt(s.end)} · {s.role}
                            </p>
                          ))}
                        </div>
                      )}
                      <button
                        onClick={() => addToast(`Message sent to ${emp.name}`, 'success')}
                        className="w-full py-2.5 text-xs font-semibold bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30 rounded-lg hover:bg-[#22c55e]/20 transition-colors"
                      >
                        Send WhatsApp
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
