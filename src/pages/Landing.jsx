import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4">
      <div className="flex items-center gap-3 mb-3">
        <img src="/shiftora-logo.png" alt="Shiftora" className="w-11 h-11 object-contain" />
        <span className="text-[#e5e5e5] font-bold text-2xl tracking-tight">Shiftora</span>
      </div>

      <p className="text-[#6b7280] text-base mb-12 text-center">
        Shift management that actually works.
      </p>

      {/* Napit pysyvät samoina */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <button
          onClick={() => navigate('/manager/login')}
          className="group flex-1 bg-[#111111] border border-[#2a2a2a] hover:border-[#2563eb]/60 rounded-2xl px-6 py-8 text-left transition-all duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"
              className="opacity-0 group-hover:opacity-100 transition-opacity">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
          <p className="text-[#e5e5e5] font-semibold text-lg mb-1">I'm a Manager</p>
          <p className="text-[#6b7280] text-sm">Manage your team &amp; schedule</p>
        </button>

        <button
          onClick={() => navigate('/employee/login')}
          className="group flex-1 bg-[#111111] border border-[#2a2a2a] hover:border-[#2563eb]/60 rounded-2xl px-6 py-8 text-left transition-all duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                <path d="M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"
              className="opacity-0 group-hover:opacity-100 transition-opacity">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
          <p className="text-[#e5e5e5] font-semibold text-lg mb-1">I'm an Employee</p>
          <p className="text-[#6b7280] text-sm">View your shifts &amp; confirm</p>
        </button>
      </div>
    </div>
  );
}