import { useMemo } from 'react';
import Header from '../components/layout/Header';
import { NetSavingsChart, SpendingPieChart, MonthlyBarChart } from '../components/charts/Charts';
import { useApp, useSummary } from '../context/AppContext';
import { getMonthlyData, getCategoryBreakdown, formatCurrency, getCategoryInfo } from '../utils/helpers';
import { TrendingUp, TrendingDown, Award, AlertTriangle, Target, Zap } from 'lucide-react';

function InsightCard({ icon: Icon, title, value, subtitle, color = 'emerald', delay = 0 }) {
  const colors = {
    emerald: 'from-emerald-500/15 to-emerald-500/5 border-emerald-500/20 text-emerald-400',
    rose: 'from-rose-500/15 to-rose-500/5 border-rose-500/20 text-rose-400',
    violet: 'from-violet-500/15 to-violet-500/5 border-violet-500/20 text-violet-400',
    amber: 'from-amber-500/15 to-amber-500/5 border-amber-500/20 text-amber-400',
  };
  const [bg, , , textColor] = colors[color].split(' ');

  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${colors[color]} border p-5 card-hover animate-slide-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${textColor} bg-white/8`}>
        <Icon size={20} />
      </div>
      <p className="label mb-1">{title}</p>
      <p className={`font-display text-xl font-bold ${textColor} mb-1`}>{value}</p>
      <p className="text-xs text-white/40 leading-relaxed">{subtitle}</p>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { totalIncome, totalExpenses, balance } = useSummary();
  const monthlyData = useMemo(() => getMonthlyData(state.transactions), [state.transactions]);
  const categoryData = useMemo(() => getCategoryBreakdown(state.transactions), [state.transactions]);

  const topCategory = categoryData[0];
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;
  const avgMonthlyExpense = monthlyData.length
    ? monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length : 0;
  const avgMonthlyIncome = monthlyData.length
    ? monthlyData.reduce((s, m) => s + m.income, 0) / monthlyData.length : 0;

  
  const lastTwo = monthlyData.slice(-2);
  const momChange = lastTwo.length === 2
    ? (((lastTwo[1].expenses - lastTwo[0].expenses) / lastTwo[0].expenses) * 100).toFixed(1)
    : null;

  // Best savings month
  const bestMonth = [...monthlyData].sort((a, b) => b.net - a.net)[0];
  const worstMonth = [...monthlyData].sort((a, b) => a.net - b.net)[0];

  return (
    <div>
      <Header
        title="Insights"
        subtitle="Spending patterns and financial observations"
      />

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <InsightCard
          icon={Award}
          title="Top Spending Category"
          value={topCategory ? `${getCategoryInfo(topCategory.category).icon} ${topCategory.name}` : 'N/A'}
          subtitle={topCategory ? `${formatCurrency(topCategory.value)} total — ${topCategory.count} transactions` : 'No data'}
          color="amber"
          delay={0}
        />
        <InsightCard
          icon={Target}
          title="Savings Rate"
          value={`${savingsRate}%`}
          subtitle={savingsRate > 20 ? '🎉 Great job! You\'re saving well above average.' : savingsRate > 10 ? '💡 Decent rate. Aim for 20%+ for better security.' : '⚠️ Try to increase savings. Target at least 20%.'}
          color={savingsRate > 20 ? 'emerald' : savingsRate > 10 ? 'violet' : 'rose'}
          delay={100}
        />
        <InsightCard
          icon={momChange !== null && momChange < 0 ? TrendingDown : TrendingUp}
          title="Month-over-Month Spending"
          value={momChange !== null ? `${momChange > 0 ? '+' : ''}${momChange}%` : 'N/A'}
          subtitle={momChange !== null
            ? `Spending ${momChange < 0 ? 'decreased' : 'increased'} vs previous month`
            : 'Not enough data for comparison'}
          color={momChange !== null && momChange < 0 ? 'emerald' : 'rose'}
          delay={200}
        />
        <InsightCard
          icon={Zap}
          title="Best Savings Month"
          value={bestMonth ? bestMonth.label : 'N/A'}
          subtitle={bestMonth ? `Saved ${formatCurrency(bestMonth.net)} that month` : 'No data'}
          color="violet"
          delay={300}
        />
        <InsightCard
          icon={AlertTriangle}
          title="Highest Expense Month"
          value={worstMonth ? worstMonth.label : 'N/A'}
          subtitle={worstMonth ? `Spent ${formatCurrency(worstMonth.expenses)} that month` : 'No data'}
          color="rose"
          delay={400}
        />
        <InsightCard
          icon={TrendingUp}
          title="Avg Monthly Income"
          value={formatCurrency(avgMonthlyIncome)}
          subtitle={`Avg expenses: ${formatCurrency(avgMonthlyExpense)} — Net: ${formatCurrency(avgMonthlyIncome - avgMonthlyExpense)}`}
          color="emerald"
          delay={500}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <p className="section-title mb-1">Net Savings Over Time</p>
          <p className="text-white/30 text-xs mb-4">Monthly income minus expenses</p>
          <NetSavingsChart data={monthlyData} />
        </div>

       
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <p className="section-title mb-1">Spending Distribution</p>
          <p className="text-white/30 text-xs mb-2">Where your money goes</p>
          <SpendingPieChart data={categoryData} />
        </div>
      </div>

      
      <div className="glass rounded-2xl p-6 animate-fade-in">
        <p className="section-title mb-6">Category Breakdown</p>
        <div className="space-y-4">
          {categoryData.map((cat, i) => {
            const pct = totalExpenses > 0 ? (cat.value / totalExpenses) * 100 : 0;
            return (
              <div key={cat.category} className="group">
                <div className="flex items-center gap-4 mb-1.5">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: cat.color + '22' }}>
                    {cat.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm text-white/70 font-medium">{cat.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-white/30">{cat.count} txns</span>
                        <span className="font-mono text-sm font-semibold" style={{ color: cat.color }}>
                          {formatCurrency(cat.value)}
                        </span>
                        <span className="text-xs text-white/30 w-10 text-right">{pct.toFixed(1)}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: cat.color }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      
      <div className="glass rounded-2xl p-6 mt-6 animate-fade-in">
        <p className="section-title mb-6">Monthly Summary Table</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/8">
                <th className="pb-3 text-left label">Month</th>
                <th className="pb-3 text-right label">Income</th>
                <th className="pb-3 text-right label">Expenses</th>
                <th className="pb-3 text-right label">Net Savings</th>
                <th className="pb-3 text-right label">Savings Rate</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map(m => {
                const rate = m.income > 0 ? ((m.net / m.income) * 100).toFixed(1) : '0';
                return (
                  <tr key={m.month} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="py-3 text-sm font-medium text-white/70">{m.label}</td>
                    <td className="py-3 text-right font-mono text-sm text-emerald-400">{formatCurrency(m.income)}</td>
                    <td className="py-3 text-right font-mono text-sm text-rose-400">{formatCurrency(m.expenses)}</td>
                    <td className={`py-3 text-right font-mono text-sm font-semibold ${m.net >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {m.net >= 0 ? '+' : ''}{formatCurrency(m.net)}
                    </td>
                    <td className="py-3 text-right">
                      <span className={`badge ${Number(rate) >= 20 ? 'badge-income' : Number(rate) >= 0 ? 'bg-amber-400/15 text-amber-400' : 'badge-expense'}`}>
                        {rate}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
