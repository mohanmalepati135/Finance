import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { formatCurrency } from '../../utils/helpers';

const isDark = document.documentElement.classList.contains('dark');
const TOOLTIP_STYLE = {
  backgroundColor: isDark ? 'rgba(15,15,40,0.97)' : 'rgba(255,255,255,0.98)',
  border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(0,0,0,0.10)',
  borderRadius: '12px',
  color: isDark ? '#ffffff' : '#0f172a',
  fontSize: '13px',
  fontWeight: '500',
  boxShadow: isDark
    ? '0 8px 32px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)'
    : '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
  padding: '10px 14px',
};


const AXIS_STYLE = { fontSize: 11, fill: 'rgba(255,255,255,0.35)', fontFamily: 'DM Sans' };


export function BalanceTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey="label" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={AXIS_STYLE} axisLine={false} tickLine={false} width={55} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          formatter={(val, name) => [formatCurrency(val), name === 'income' ? 'Income' : 'Expenses']}
          labelStyle={{ 
            color: document.documentElement.classList.contains('dark') 
              ? 'rgba(255,255,255,0.6)' 
              : 'rgba(15,23,42,0.5)', 
            marginBottom: 4 
          }}
        />
        <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} fill="url(#incomeGrad)" dot={false} activeDot={{ r: 4, fill: '#10b981' }} />
        <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseGrad)" dot={false} activeDot={{ r: 4, fill: '#f43f5e' }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function MonthlyBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barGap={4} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis dataKey="label" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={AXIS_STYLE} axisLine={false} tickLine={false} width={55} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          formatter={(val, name) => [formatCurrency(val), name === 'income' ? 'Income' : 'Expenses']}
         labelStyle={{ 
  color: document.documentElement.classList.contains('dark') 
    ? 'rgba(255,255,255,0.6)' 
    : 'rgba(15,23,42,0.5)', 
  marginBottom: 4 
}}
          cursor={{ fill: 'rgba(255,255,255,0.03)' }}
        />
        <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} fillOpacity={0.85} />
        <Bar dataKey="expenses" fill="#f43f5e" radius={[6, 6, 0, 0]} fillOpacity={0.85} />
        <Legend formatter={v => <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{v === 'income' ? 'Income' : 'Expenses'}</span>} />
      </BarChart>
    </ResponsiveContainer>
  );
}


const RADIAN = Math.PI / 180;
function CustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  if (percent < 0.06) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={500}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export function SpendingPieChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={100}
          paddingAngle={3}
          dataKey="value"
          labelLine={false}
          label={<CustomLabel />}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} fillOpacity={0.85} stroke="transparent" />
          ))}
        </Pie>
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          formatter={(val, name, props) => [formatCurrency(val), props.payload.name]}
          labelFormatter={() => ''}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}


export function NetSavingsChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey="label" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} tick={AXIS_STYLE} axisLine={false} tickLine={false} width={55} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          formatter={(val) => [formatCurrency(val), 'Net Savings']}
          labelStyle={{ 
  color: document.documentElement.classList.contains('dark') 
    ? 'rgba(255,255,255,0.6)' 
    : 'rgba(15,23,42,0.5)', 
  marginBottom: 4 
}}
        />
        <Area type="monotone" dataKey="net" stroke="#8b5cf6" strokeWidth={2} fill="url(#netGrad)" dot={false} activeDot={{ r: 4, fill: '#8b5cf6' }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
