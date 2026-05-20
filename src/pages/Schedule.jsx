import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Topbar from '../components/Topbar';
import AddShiftModal from '../components/AddShiftModal';
import { employees, shifts as mockShifts } from '../data/mockData';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function fmt(h) {
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

function ShiftRow({ shift }) {
  const emp = employees.find(e => e.id === shift.employeeId);
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2a2a2a]/50 last:border-0">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
        shift.status === 'open'
          ? 'bg-[#ef4444]/10 text-[#ef4444]'
          : 'bg-[#2563eb]/15 text-[#2563eb]'
      }`}>
        {emp ? emp.avatar : '?'}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#e5e5e5]">
          {emp ? emp.name : <span className="text-[#ef4444]">Open Shift</span>}
        </p>
        <p className="text-xs text-[#6b7280]">{shift.role}</p>
      </div>
      <p className="text-sm text-[#6b7280] shrink-0">{fmt(shift.start)}–{fmt(shift.end)}</p>
    </div>
  );
}

function Group({ title, shifts }) {
  if (shifts.length === 0) return null;
  return (
    <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[#2a2a2a]">
        <p className="text-[10px] font-bold text-[#6b7280] uppercase tracking-widest">{title}</p>
      </div>
      {shifts.map(s => <ShiftRow key={s.id} shift={s} />)}
    </div>
  );
}

export default function Schedule() {
  const { addToast, location, setLocation } = useOutletContext();
  const [shifts, setShifts] = useState(mockShifts);
  const [activeDay, setActiveDay] = useState('Mon');
  const [addModal, setAddModal] = useState(false);

  const dayShifts = shifts
    .filter(s => s.day === activeDay)
    .sort((a, b) => a.start - b.start);

  const morning   = dayShifts.filter(s => s.start < 12);
  const afternoon = dayShifts.filter(s => s.start >= 12 && s.start < 17);
  const evening   = dayShifts.filter(s => s.start >= 17);

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Schedule" location={location} onLocation={setLocation} />

      <div className="px-4 pt-4 pb-2 flex items-center gap-2">
        <div className="flex gap-1 flex-1 overflow-x-auto">
          {DAYS.map(d => (
            <button
              key={d}
              onClick={() => setActiveDay(d)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors shrink-0 ${
                activeDay === d
                  ? 'bg-[#2563eb] text-white'
                  : 'text-[#6b7280] hover:text-[#e5e5e5] hover:bg-[#1a1a1a]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <button
          onClick={() => setAddModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563eb] text-white text-xs font-semibold rounded-lg hover:bg-[#9585f9] transition-colors shrink-0 ml-1"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add
        </button>
      </div>

      <div className="p-4 space-y-3">
        {dayShifts.length === 0 ? (
          <div className="mt-16 text-center text-sm text-[#6b7280]">
            No shifts for {activeDay}
          </div>
        ) : (
          <>
            <Group title="Morning"   shifts={morning} />
            <Group title="Afternoon" shifts={afternoon} />
            <Group title="Evening"   shifts={evening} />
          </>
        )}
      </div>

      {addModal && (
        <AddShiftModal
          defaultDay={activeDay}
          onClose={() => setAddModal(false)}
          onAdd={shift => {
            setShifts(s => [...s, shift]);
            addToast('Shift added', 'success');
          }}
        />
      )}
    </div>
  );
}
