import { useOutletContext } from 'react-router-dom';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from 'recharts';
import Topbar from '../components/Topbar';
import { analyticsWeekly, topPerformers, metrics } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-[#6b7280] mb-1.5">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="font-medium">
          {p.name}: {typeof p.value === 'number' && p.name.toLowerCase().includes('cost')
            ? `$${p.value.toLocaleString()}`
            : p.value}
          {p.name.toLowerCase().includes('rate') ? '%' : ''}
          {p.name.toLowerCase().includes('time') ? 'm' : ''}
        </p>
      ))}
    </div>
  );
};

function ChartCard({ title, children }) {
  return (
    <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-5">
      <p className="text-sm font-semibold text-[#e5e5e5] mb-4">{title}</p>
      {children}
    </div>
  );
}

export default function Analytics() {
  const { addToast, location, setLocation } = useOutletContext();

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Reports" location={location} onLocation={setLocation} />

      <div className="p-6 space-y-6">
        {/* KPI summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Fill Rate (6-wk avg)', value: `${Math.round(analyticsWeekly.reduce((a,w) => a + w.fillRate, 0) / analyticsWeekly.length)}%`, accent: 'text-[#2563eb]' },
            { label: 'Avg Labor Cost', value: `$${Math.round(analyticsWeekly.reduce((a,w) => a + w.laborCost, 0) / analyticsWeekly.length).toLocaleString()}` },
            { label: 'Avg Replace Time', value: `${Math.round(analyticsWeekly.reduce((a,w) => a + w.replacementTime, 0) / analyticsWeekly.length)}m` },
            { label: 'Top Performer', value: topPerformers[0].name.split(' ')[0], accent: 'text-[#22c55e]' },
          ].map(card => (
            <div key={card.label} className="bg-[#111111] border border-[#2a2a2a] rounded-xl px-5 py-4">
              <p className="text-xs font-medium text-[#6b7280] mb-1">{card.label}</p>
              <p className={`text-xl font-bold ${card.accent || 'text-[#e5e5e5]'}`}>{card.value}</p>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Fill rate trend */}
          <ChartCard title="Fill Rate Trend (%)">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analyticsWeekly}>
                <defs>
                  <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[70, 100]} tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="fillRate" name="Fill Rate" stroke="#2563eb" strokeWidth={2} fill="url(#fillGrad)" dot={{ fill: '#2563eb', r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Labor cost vs budget */}
          <ChartCard title="Labor Cost vs Budget ($)">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={analyticsWeekly} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#6b7280' }} />
                <Bar dataKey="laborBudget" name="Budget" fill="#2a2a2a" radius={[3,3,0,0]} />
                <Bar dataKey="laborCost" name="Labor Cost" fill="#2563eb" radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Replacement time */}
          <ChartCard title="Avg Replacement Time (minutes)">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={analyticsWeekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="replacementTime" name="Replace Time" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Top performers */}
          <ChartCard title="Top Performers — Reliability Score">
            <div className="space-y-3">
              {topPerformers.map((p, i) => (
                <div key={p.name} className="flex items-center gap-3">
                  <span className="text-xs text-[#6b7280] w-4 shrink-0">#{i + 1}</span>
                  <div className="w-7 h-7 rounded-full bg-[#2563eb]/15 flex items-center justify-center text-[#2563eb] text-[10px] font-bold shrink-0">
                    {p.name.split(' ').map(x => x[0]).join('')}
                  </div>
                  <span className="text-sm text-[#e5e5e5] flex-1 min-w-0 truncate">{p.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-28 h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${p.score}%`, background: `hsl(${p.score * 1.2}, 70%, 60%)` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#2563eb] w-8 text-right">{p.score}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-[#6b7280]">{p.shiftsCompleted} shifts</p>
                    {p.lateCount > 0 && <p className="text-[10px] text-[#f59e0b]">{p.lateCount} late</p>}
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
