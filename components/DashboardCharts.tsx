"use client";

import { FunnelChart, Funnel, Tooltip as RechartsTooltip, LabelList, ResponsiveContainer, LineChart, Line } from 'recharts';

export function ConversionFunnel() {
  const data = [
    { name: 'Raw Prospects', value: 1240, fill: '#1e293b' },
    { name: 'Contacted', value: 850, fill: '#334155' },
    { name: 'Qualified', value: 430, fill: '#4f46e5' },
    { name: 'Converted', value: 185, fill: '#6366f1' }
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <FunnelChart>
          <RechartsTooltip 
            cursor={{fill: '#0f172a'}} 
            contentStyle={{backgroundColor: '#020617', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '8px', fontSize: '12px'}} 
            itemStyle={{color: '#818cf8', fontWeight: 'bold'}}
          />
          <Funnel dataKey="value" data={data} isAnimationActive>
            <LabelList position="right" fill="#cbd5e1" stroke="none" dataKey="name" fontSize={12} fontWeight="bold" />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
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
        <LineChart data={mockTrendGenerators[index]}>
          <Line type="monotone" dataKey="val" stroke={color} strokeWidth={2.5} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
