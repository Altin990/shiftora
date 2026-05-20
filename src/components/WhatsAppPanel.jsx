import { useState } from 'react';
import { whatsappMessages } from '../data/mockData';

const INTENT_META = {
  'absence.report':    { label: 'Absence Report',     bg: 'bg-[#ef4444]/10', text: 'text-[#ef4444]',  border: 'border-[#ef4444]/30',  dot: 'bg-[#ef4444]',  canFindCover: true },
  'availability.offer':{ label: 'Availability Offer', bg: 'bg-[#22c55e]/10', text: 'text-[#22c55e]',  border: 'border-[#22c55e]/30',  dot: 'bg-[#22c55e]',  canFindCover: false },
  'late.notice':       { label: 'Late Notice',        bg: 'bg-[#f59e0b]/10', text: 'text-[#f59e0b]',  border: 'border-[#f59e0b]/30',  dot: 'bg-[#f59e0b]',  canFindCover: true },
  'shift.cover':       { label: 'Shift Cover',        bg: 'bg-[#2563eb]/10', text: 'text-[#2563eb]',  border: 'border-[#2563eb]/30',  dot: 'bg-[#2563eb]',  canFindCover: false },
  'shift.swap':        { label: 'Shift Swap',         bg: 'bg-[#3b82f6]/10', text: 'text-[#3b82f6]',  border: 'border-[#3b82f6]/30',  dot: 'bg-[#3b82f6]',  canFindCover: false },
};

const WA_SVG_PATHS = (
  <>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.117 1.524 5.849L.057 24l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.787 9.787 0 01-4.988-1.364l-.358-.213-3.713.973.99-3.618-.234-.372A9.786 9.786 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182S21.818 6.578 21.818 12 17.422 21.818 12 21.818z"/>
  </>
);

const WA_ICON = <svg width="15" height="15" viewBox="0 0 24 24" fill="#22c55e">{WA_SVG_PATHS}</svg>;

export default function WhatsAppPanel({ onToast, onFindCover, collapsed, onToggle }) {
  const [messages, setMessages] = useState(whatsappMessages);
  const [expanded, setExpanded] = useState(null);

  const unread = messages.filter(m => !m.processed).length;

  const markProcessed = (e, id) => {
    e.stopPropagation();
    setMessages(m => m.map(x => x.id === id ? { ...x, processed: true } : x));
    onToast?.('Message marked as processed', 'success');
  };

  const messageItems = messages.map(msg => {
    const meta = INTENT_META[msg.intent] || { label: msg.intent, bg: 'bg-[#1a1a1a]', text: 'text-[#6b7280]', border: 'border-[#2a2a2a]', dot: 'bg-[#6b7280]', canFindCover: false };
    const isExpanded = expanded === msg.id;

    return (
      <div
        key={msg.id}
        className={`border-b border-[#2a2a2a]/50 last:border-0 transition-colors ${msg.processed ? 'opacity-40' : 'hover:bg-[#1a1a1a]/60'} cursor-pointer`}
        onClick={() => setExpanded(isExpanded ? null : msg.id)}
      >
        <div className="px-3 py-3">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dot} ${msg.processed ? 'opacity-0' : ''}`} />
              <span className="text-xs font-semibold text-[#e5e5e5] truncate">{msg.from}</span>
            </div>
            <span className="text-[10px] text-[#6b7280] shrink-0">{msg.time}</span>
          </div>
          <p className={`text-[11px] text-[#6b7280] leading-snug ml-3 mb-2 ${isExpanded ? '' : 'line-clamp-1'}`}>
            {msg.text}
          </p>
          <div className="ml-3 flex items-center gap-2 flex-wrap">
            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border ${meta.bg} ${meta.text} ${meta.border}`}>
              {meta.label}
            </span>
            {isExpanded && meta.canFindCover && msg.shiftRef && !msg.processed && (
              <button
                onClick={e => { e.stopPropagation(); onFindCover?.(msg.shiftRef); }}
                className="text-[10px] font-bold px-2 py-0.5 bg-[#2563eb] text-white rounded hover:bg-[#9585f9] transition-colors"
              >
                Find Cover →
              </button>
            )}
            {isExpanded && !msg.processed && (
              <button
                onClick={e => markProcessed(e, msg.id)}
                className="text-[10px] text-[#6b7280] hover:text-[#e5e5e5] transition-colors ml-auto"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    );
  });

  const panelFooter = (
    <div className="px-4 py-3 border-t border-[#2a2a2a] shrink-0">
      <p className="text-[10px] text-[#6b7280] text-center">{unread} unread · auto-classified by AI</p>
    </div>
  );

  return (
    <>
      {/* Desktop: collapsed strip */}
      {collapsed && (
        <div className="hidden md:flex w-12 shrink-0 border-l border-[#2a2a2a] bg-[#111111] flex-col items-center pt-4 gap-4">
          <button
            onClick={onToggle}
            title="Open WhatsApp panel"
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] transition-colors relative"
          >
            {WA_ICON}
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ef4444] rounded-full text-[9px] text-white flex items-center justify-center font-bold">
                {unread}
              </span>
            )}
          </button>
          <div className="w-px h-full bg-[#2a2a2a]/50" />
        </div>
      )}

      {/* Desktop: full panel */}
      {!collapsed && (
        <div className="hidden md:flex w-72 shrink-0 border-l border-[#2a2a2a] bg-[#111111] flex-col h-screen sticky top-0 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a] shrink-0">
            <div className="flex items-center gap-2">
              {WA_ICON}
              <span className="text-sm font-semibold text-[#e5e5e5]">WhatsApp</span>
              {unread > 0 && (
                <span className="w-5 h-5 bg-[#ef4444] rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                  {unread}
                </span>
              )}
            </div>
            <button
              onClick={onToggle}
              title="Collapse"
              className="text-[#6b7280] hover:text-[#e5e5e5] transition-colors p-1 rounded"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">{messageItems}</div>
          {panelFooter}
        </div>
      )}

      {/* Mobile: FAB — always visible, above bottom nav */}
      <button
        onClick={onToggle}
        className="md:hidden fixed bottom-20 right-4 z-40 relative w-14 h-14 bg-[#22c55e] rounded-full flex items-center justify-center shadow-xl"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">{WA_SVG_PATHS}</svg>
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ef4444] rounded-full text-[10px] text-white flex items-center justify-center font-bold">
            {unread}
          </span>
        )}
      </button>

      {/* Mobile: bottom sheet */}
      {!collapsed && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onToggle} />
          <div className="relative bg-[#111111] border-t border-[#2a2a2a] rounded-t-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a] shrink-0">
              <div className="flex items-center gap-2">
                {WA_ICON}
                <span className="text-sm font-semibold text-[#e5e5e5]">WhatsApp</span>
                {unread > 0 && (
                  <span className="w-5 h-5 bg-[#ef4444] rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                    {unread}
                  </span>
                )}
              </div>
              <button
                onClick={onToggle}
                className="text-[#6b7280] hover:text-[#e5e5e5] transition-colors p-1.5 rounded-lg bg-[#1a1a1a]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{messageItems}</div>
            {panelFooter}
          </div>
        </div>
      )}
    </>
  );
}
