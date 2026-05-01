import { CATEGORIES } from '../data/transactions';

export function formatCurrency(amount, short = false) {
  if (short && amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (short && amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function getMonthLabel(dateStr) {
  const d = new Date(dateStr + '-01');
  return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

export function getCategoryInfo(cat) {
  return CATEGORIES[cat] || { label: cat, icon: '📌', color: '#64748b' };
}

export function getMonthlyData(transactions) {
  const map = {};
  transactions.forEach(t => {
    const month = t.date.substring(0, 7);
    if (!map[month]) map[month] = { month, income: 0, expenses: 0 };
    if (t.type === 'income') map[month].income += t.amount;
    else map[month].expenses += t.amount;
  });
  return Object.values(map)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(d => ({ ...d, net: d.income - d.expenses, label: getMonthLabel(d.month) }));
}

export function getCategoryBreakdown(transactions) {
  const map = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    if (!map[t.category]) map[t.category] = { category: t.category, value: 0, count: 0 };
    map[t.category].value += t.amount;
    map[t.category].count += 1;
  });
  return Object.values(map)
    .sort((a, b) => b.value - a.value)
    .map(d => ({ ...d, ...getCategoryInfo(d.category), name: getCategoryInfo(d.category).label }));
}

export function generateId() {
  return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export const MONTHS = [
  { value: '2025-01', label: 'January 2025' },
  { value: '2025-02', label: 'February 2025' },
  { value: '2025-03', label: 'March 2025' },
  { value: '2025-04', label: 'April 2025' },
  { value: '2025-05', label: 'May 2025' },
  { value: '2025-06', label: 'June 2025' },
];
