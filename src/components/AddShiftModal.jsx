import { useState } from 'react';
import { employees } from '../data/mockData';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const ROLES = ['Server', 'Bartender', 'Cook', 'Host', 'Manager'];

export default function AddShiftModal({ defaultDay, onClose, onAdd }) {
  const [form, setForm] = useState({
    employeeId: '',
    day: defaultDay || 'Mon',
    start: 9,
    end: 17,
    role: 'Server',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const fmt = h => {
    const ampm = h < 12 ? 'AM' : 'PM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:00 ${ampm}`;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const emp = form.employeeId ? employees.find(e => e.id === form.employeeId) : null;
    onAdd({
      id: `s_${Date.now()}`,
      employeeId: form.employeeId || null,
      day: form.day,
      start: Number(form.start),
      end: Number(form.end),
      role: form.role,
      status: form.employeeId ? 'pending' : 'open',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#111111] border border-[#2a2a2a] rounded-t-2xl md:rounded-2xl w-full md:max-w-md md:mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#2a2a2a]">
          <h2 className="text-base font-semibold text-[#e5e5e5]">Add Shift</h2>
          <button onClick={onClose} className="text-[#6b7280] hover:text-[#e5e5e5] transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Employee */}
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Employee <span className="text-[#3a3a3a]">(leave blank for Open shift)</span></label>
            <select
              value={form.employeeId}
              onChange={e => {
                const emp = employees.find(x => x.id === e.target.value);
                set('employeeId', e.target.value);
                if (emp) set('role', emp.role);
              }}
              className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-[#e5e5e5] outline-none focus:border-[#2563eb]/60 transition-colors"
            >
              <option value="">— Open Shift —</option>
              {employees.map(e => (
                <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
              ))}
            </select>
          </div>

          {/* Day */}
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Day</label>
            <div className="grid grid-cols-7 gap-1">
              {DAYS.map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => set('day', d)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors ${
                    form.day === d
                      ? 'bg-[#2563eb] text-white'
                      : 'bg-[#1a1a1a] text-[#6b7280] hover:text-[#e5e5e5] border border-[#2a2a2a]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Time range */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Start</label>
              <select
                value={form.start}
                onChange={e => set('start', Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-[#e5e5e5] outline-none focus:border-[#2563eb]/60 transition-colors"
              >
                {hours.map(h => <option key={h} value={h}>{fmt(h)}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6b7280] mb-1.5">End</label>
              <select
                value={form.end}
                onChange={e => set('end', Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-[#e5e5e5] outline-none focus:border-[#2563eb]/60 transition-colors"
              >
                {hours.filter(h => h > form.start).map(h => <option key={h} value={h}>{fmt(h)}</option>)}
              </select>
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1.5">Role</label>
            <select
              value={form.role}
              onChange={e => set('role', e.target.value)}
              className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-[#e5e5e5] outline-none focus:border-[#2563eb]/60 transition-colors"
            >
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-medium bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#6b7280] hover:text-[#e5e5e5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 text-sm font-medium bg-[#2563eb] rounded-lg text-white hover:bg-[#9585f9] transition-colors"
            >
              Add Shift
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
