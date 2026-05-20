import { useState } from 'react';
import { locations, notifications as mockNotifs } from '../data/mockData';

export default function Topbar({ title, search, onSearch, location, onLocation }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [notifs, setNotifs] = useState(mockNotifs);

  const unread = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));

  return (
    <header className="h-14 px-4 md:px-6 flex items-center gap-3 md:gap-4 border-b border-[#2a2a2a] bg-[#0a0a0a] sticky top-0 z-30">
      {/* Mobile logo mark */}
      <div className="md:hidden w-7 h-7 rounded-lg bg-[#2563eb] flex items-center justify-center shrink-0">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      </div>
      <h1 className="text-[#e5e5e5] font-semibold text-sm md:text-base flex-shrink-0">{title}</h1>

      <div className="flex-1" />

      {/* Search — hidden on mobile */}
      {onSearch !== undefined && (
        <div className="relative hidden md:block">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280]"
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search employees…"
            value={search}
            onChange={e => onSearch(e.target.value)}
            className="w-48 pl-8 pr-3 py-1.5 text-sm bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#e5e5e5] placeholder-[#6b7280] outline-none focus:border-[#2563eb]/60 transition-colors"
          />
        </div>
      )}

      {/* Location switcher */}
      <div className="relative">
        <button
          onClick={() => { setLocOpen(o => !o); setNotifOpen(false); }}
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#e5e5e5] hover:border-[#2563eb]/50 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span className="max-w-[130px] truncate">
            {locations.find(l => l.id === location)?.name || locations[0].name}
          </span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>

        {locOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setLocOpen(false)} />
            <div className="absolute right-0 top-full mt-1 w-52 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl shadow-2xl z-50 py-1 overflow-hidden">
              {locations.map(loc => (
                <button
                  key={loc.id}
                  onClick={() => { onLocation(loc.id); setLocOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    loc.id === location
                      ? 'text-[#2563eb] bg-[#2563eb]/10'
                      : 'text-[#e5e5e5] hover:bg-[#2a2a2a]'
                  }`}
                >
                  {loc.name}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen(o => !o); setLocOpen(false); }}
          className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#6b7280] hover:text-[#e5e5e5] hover:border-[#2563eb]/50 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ef4444] rounded-full text-[10px] text-white flex items-center justify-center font-bold">
              {unread}
            </span>
          )}
        </button>

        {notifOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
            <div className="absolute right-0 top-full mt-1 w-80 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a]">
                <span className="text-sm font-semibold text-[#e5e5e5]">Notifications</span>
                <button onClick={markAllRead} className="text-xs text-[#2563eb] hover:underline">Mark all read</button>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifs.map(n => (
                  <div key={n.id} className={`px-4 py-3 border-b border-[#2a2a2a]/50 last:border-0 ${n.read ? 'opacity-50' : ''}`}>
                    <div className="flex items-start gap-2.5">
                      {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-1.5 shrink-0" />}
                      {n.read && <div className="w-1.5 h-1.5 shrink-0" />}
                      <div>
                        <p className="text-sm text-[#e5e5e5] leading-snug">{n.text}</p>
                        <p className="text-xs text-[#6b7280] mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
