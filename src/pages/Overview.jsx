import { useMemo } from 'react';
import Header from '../components/layout/Header';
import SummaryCard from '../components/ui/SummaryCard';
import { BalanceTrendChart, SpendingPieChart, MonthlyBarChart } from '../components/charts/Charts';
import { useApp, useSummary } from '../context/AppContext';
import { getMonthlyData, getCategoryBreakdown, formatCurrency, formatDate, getCategoryInfo } from '../utils/helpers';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function Overview() {
  const { state } = useApp();
  const { totalIncome, totalExpenses, balance } = useSummary();
  const monthlyData = useMemo(() => getMonthlyData(state.transactions), [state.transactions]);
  const categoryData = useMemo(() => getCategoryBreakdown(state.transactions), [state.transactions]);

 
  const recent = useMemo(() =>
    [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5),
    [state.transactions]
  );

  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0.0';
  const avgMonthlyExpense = monthlyData.length > 0
    ? monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length
    : 0;

  return (
    <div>
      <Header
        title="Overview"
        subtitle={`Welcome back — ${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`}
      />

      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <SummaryCard
          label="Total Balance"
          amount={balance}
          icon="💰"
          color={balance >= 0 ? 'emerald' : 'rose'}
          trendLabel="Lifetime net position"
          delay={0}
        />
        <SummaryCard
          label="Total Income"
          amount={totalIncome}
          icon="📈"
          color="violet"
          trendLabel="All recorded income"
          delay={100}
        />
        <SummaryCard
          label="Total Expenses"
          amount={totalExpenses}
          icon="📉"
          color="rose"
          trendLabel="All recorded spending"
          delay={200}
        />
        <SummaryCard
          label="Savings Rate"
          amount={0}
          icon="🎯"
          color="amber"
          trendLabel={`${savingsRate}% of income saved`}
          delay={300}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        
        <div className="xl:col-span-2 glass rounded-2xl p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <p className="section-title">Balance Trend</p>
            <div className="flex items-center gap-4 text-xs text-white/40">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />Income</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400 inline-block" />Expenses</span>
            </div>
          </div>
          <BalanceTrendChart data={monthlyData} />
        </div>

        
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <p className="section-title mb-1">Spending Breakdown</p>
          <p className="text-white/30 text-xs mb-4">By category</p>
          <SpendingPieChart data={categoryData.slice(0, 6)} />
          <div className="mt-4 space-y-2">
            {categoryData.slice(0, 4).map(cat => (
              <div key={cat.category} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{cat.icon}</span>
                  <span className="text-xs text-white/50">{cat.name}</span>
                </div>
                <span className="font-mono text-xs font-medium" style={{ color: cat.color }}>
                  {formatCurrency(cat.value, true)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        <div className="xl:col-span-2 glass rounded-2xl p-6 animate-fade-in">
          <p className="section-title mb-1">Monthly Comparison</p>
          <p className="text-white/30 text-xs mb-4">Income vs Expenses per month</p>
          <MonthlyBarChart data={monthlyData} />
        </div>

        
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <p className="section-title mb-4">Recent Activity</p>
          <div className="space-y-3">
            {recent.map(t => {
              const cat = getCategoryInfo(t.category);
              return (
                <div key={t.id} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: cat.color + '22' }}>
                    {cat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/80 truncate font-medium">{t.description}</p>
                    <p className="text-xs text-white/30">{formatDate(t.date)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {t.type === 'income'
                      ? <ArrowUpRight size={12} className="text-emerald-400" />
                      : <ArrowDownRight size={12} className="text-rose-400" />
                    }
                    <span className={`font-mono text-sm font-semibold ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {formatCurrency(t.amount, true)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <a href="/transactions" className="mt-4 block text-center text-xs text-violet-400 hover:text-violet-300 transition-colors py-2 border border-white/8 rounded-xl hover:bg-white/5">
            View all transactions →
          </a>
        </div>
      </div>
    </div>
  );
}
