import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

export default function SummaryCard({ label, amount, icon, trend, trendLabel, color = 'emerald', delay = 0 }) {
  const colorMap = {
    emerald: {
      bg: 'from-emerald-500/15 to-emerald-500/5',
      border: 'border-emerald-500/20',
      icon: 'bg-emerald-500/20 text-emerald-400',
      amount: 'text-emerald-400',
      glow: 'glow-green',
    },
    rose: {
      bg: 'from-rose-500/15 to-rose-500/5',
      border: 'border-rose-500/20',
      icon: 'bg-rose-500/20 text-rose-400',
      amount: 'text-rose-400',
      glow: '',
    },
    violet: {
      bg: 'from-violet-500/15 to-violet-500/5',
      border: 'border-violet-500/20',
      icon: 'bg-violet-500/20 text-violet-400',
      amount: 'text-violet-400',
      glow: 'glow-violet',
    },
    amber: {
      bg: 'from-amber-500/15 to-amber-500/5',
      border: 'border-amber-500/20',
      icon: 'bg-amber-500/20 text-amber-400',
      amount: 'text-amber-400',
      glow: '',
    },
  };

  const c = colorMap[color];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${c.bg} border ${c.border} p-6 card-hover animate-slide-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/2 blur-xl" />

      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${c.icon} flex items-center justify-center text-xl`}>
          {icon}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
            trend >= 0 ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
          }`}>
            {trend >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(trend).toFixed(1)}%
          </div>
        )}
      </div>

      <p className="label mb-2">{label}</p>
      <p className={`font-mono text-2xl font-bold tracking-tight ${c.amount}`}>
        {formatCurrency(amount)}
      </p>
      {trendLabel && <p className="text-xs text-white/30 mt-1">{trendLabel}</p>}
    </div>
  );
}
