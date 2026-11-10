import {PieChart, Pie, Cell, ResponsiveContainer, Tooltip} from 'recharts';
import {Info} from 'lucide-react';

export default function CohortDistributionChart() {
  const data = [
    {name: 'CN (Cognitively Normal)', short: 'CN', value: 100, color: '#078BFF', pct: '33.3%'},
    {name: 'MCI (Mild Cognitive Impairment)', short: 'MCI', value: 100, color: '#08D9F2', pct: '33.3%'},
    {name: "AD (Alzheimer's Disease)", short: 'AD', value: 100, color: '#8B5CF6', pct: '33.3%'},
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-base font-extrabold text-[#142B4E]">
            Research Cohort Distribution
          </h3>
          <span className="text-[10px] font-bold text-[#078BFF] bg-[#F3F7FD] px-2 py-0.5 rounded border border-[#DFE9F5]">
            N = 300
          </span>
        </div>
        <p className="text-xs text-slate-500">
          Subject distribution across the three diagnostic categories.
        </p>
      </div>

      {/* Donut Chart with Center Number */}
      <div className="relative h-56 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={92}
              paddingAngle={3}
              dataKey="value"
              stroke="#FFFFFF"
              strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: unknown) => [`${value} subjects (33.3%)`, 'Cohort Size']}
              contentStyle={{
                backgroundColor: '#071A36',
                borderColor: '#0B2B55',
                borderRadius: '12px',
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: 600,
              }}
              itemStyle={{color: '#08D9F2'}}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Donut Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
          <span className="text-2xl font-black text-[#142B4E]">300</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total Subjects
          </span>
        </div>
      </div>

      {/* Legend & Details */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <div className="grid grid-cols-3 gap-2 text-xs">
          {data.map((item) => (
            <div key={item.short} className="p-2.5 rounded-xl bg-[#F3F7FD] border border-[#DFE9F5] text-center space-y-0.5">
              <div className="flex items-center justify-center gap-1.5 font-bold text-[#142B4E]">
                <span className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}} />
                <span>{item.short}</span>
              </div>
              <div className="text-xs font-black text-[#142B4E]">{item.value}</div>
              <div className="text-[10px] text-slate-400">{item.pct}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-400">
          <Info size={13} className="text-[#078BFF] shrink-0" />
          <span>Represents the balanced experimental cohort, not live predictions.</span>
        </div>
      </div>
    </div>
  );
}

