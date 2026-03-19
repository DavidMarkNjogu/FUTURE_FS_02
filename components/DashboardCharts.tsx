"use client";

import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

const revenueData = [
  { name: 'Jan', gross: 90000, net: 65000, expenses: 25000 },
  { name: 'Feb', gross: 110000, net: 80000, expenses: 30000 },
  { name: 'Mar', gross: 115000, net: 85000, expenses: 30000 },
  { name: 'Apr', gross: 130000, net: 90000, expenses: 40000 },
  { name: 'May', gross: 140000, net: 100000, expenses: 40000 },
  { name: 'Jun', gross: 142000, net: 105000, expenses: 37000 },
  { name: 'Jul', gross: 146000, net: 115893, expenses: 40198 },
  { name: 'Aug', gross: 155000, net: 125000, expenses: 30000 },
];

export function RevenueAreaChart() {
  return (
    <div className="h-72 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorGross" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
          <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
          <RechartsTooltip 
            contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} 
            itemStyle={{ fontWeight: '500' }}
          />
          <Area type="monotone" dataKey="gross" name="Gross Revenue" stroke="#818cf8" strokeWidth={2} fillOpacity={1} fill="url(#colorGross)" />
          <Area type="monotone" dataKey="net" name="Nett Revenue" stroke="#38bdf8" strokeWidth={2} fillOpacity={1} fill="url(#colorNet)" />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#fbbf24" strokeWidth={2} fillOpacity={1} fill="url(#colorExp)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const sourceData = [
  { name: 'LinkedIn', value: 60, color: '#3b82f6' },
  { name: 'Campaigns', value: 24, color: '#f59e0b' },
  { name: 'Websites', value: 10, color: '#10b981' },
  { name: 'Miscellaneous', value: 6, color: '#64748b' },
];

export function LeadSourceDonut() {
  return (
    <div className="h-48 w-full flex items-center justify-center relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={sourceData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {sourceData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <RechartsTooltip 
            contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a' }} 
            itemStyle={{ fontWeight: 'bold' }}
            formatter={(value: any) => `${value}%`}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-extrabold text-slate-900">100%</span>
        <span className="text-xs text-slate-500 font-medium">Total</span>
      </div>
    </div>
  );
}

const mockTrendGenerators = [
  Array.from({length: 10}).map(() => ({ val: Math.floor(Math.random() * 20) + 10 })),
  Array.from({length: 10}).map(() => ({ val: Math.floor(Math.random() * 30) + 40 })),
  Array.from({length: 10}).map(() => ({ val: Math.floor(Math.random() * 50) + 20 })),
  Array.from({length: 10}).map(() => ({ val: Math.floor(Math.random() * 10) + 5 }))
];

export function Sparkline({ color, index = 0 }: { color: string, index?: number }) {
  return (
    <div className="h-12 w-24">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockTrendGenerators[index]}>
          <defs>
            <linearGradient id={`sparkColor${index}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.5}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="val" stroke={color} strokeWidth={2.5} fillOpacity={1} fill={`url(#sparkColor${index})`} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
