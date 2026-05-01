import { useState } from 'react';
import Header from '../components/layout/Header';
import TransactionModal from '../components/ui/TransactionModal';
import { useApp, useFilteredTransactions } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';
import { formatCurrency, formatDate, getCategoryInfo, MONTHS } from '../utils/helpers';
import {
  Plus, Search, ArrowUpDown, Edit2, Trash2,
  ArrowUpRight, ArrowDownRight, Download, X, Shield, Eye,
} from 'lucide-react';

export default function Transactions() {
  const { state, dispatch } = useApp();
  const filtered = useFilteredTransactions();
  const [modal, setModal] = useState(null); // null | 'add' | transaction object
  const [deleteId, setDeleteId] = useState(null);
  const isAdmin = state.role === 'admin';

  function toggleSort(field) {
    dispatch({
      type: 'SET_SORT',
      payload: {
        field,
        direction: state.sort.field === field && state.sort.direction === 'asc' ? 'desc' : 'asc',
      },
    });
  }

  function handleDelete(id) {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    setDeleteId(null);
  }

  function exportCSV() {
    const rows = [
      ['Date', 'Description', 'Category', 'Type', 'Amount'],
      ...filtered.map(t => [t.date, t.description, getCategoryInfo(t.category).label, t.type, t.amount]),
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'transactions.csv'; a.click();
  }

  const hasFilters =
    state.filters.search || state.filters.type !== 'all' ||
    state.filters.category !== 'all' || state.filters.month !== 'all';

  const SortIcon = ({ field }) => (
    <ArrowUpDown
      size={12}
      className={`ml-1 inline ${state.sort.field === field ? 'text-emerald-400' : 'text-white/20'}`}
    />
  );

  return (
    <div>
      <Header
        title="Transactions"
        subtitle={`${filtered.length} of ${state.transactions.length} transactions`}
      />

      
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-5 border text-sm transition-all duration-300 ${
        isAdmin
          ? 'bg-emerald-500/8 border-emerald-500/20 text-emerald-300'
          : 'bg-violet-500/8 border-violet-500/20 text-violet-300'
      }`}>
        {isAdmin ? <Shield size={15} /> : <Eye size={15} />}
        <span>
          {isAdmin
            ? 'Admin mode — you can add, edit, and delete transactions.'
            : 'Viewer mode — read only. Switch to Admin in the header to modify data.'}
        </span>
      </div>

      
      <div className="glass rounded-2xl p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              className="input-field w-full pl-9"
              placeholder="Search transactions..."
              value={state.filters.search}
              onChange={e => dispatch({ type: 'SET_FILTERS', payload: { search: e.target.value } })}
            />
          </div>

          <div className="flex rounded-xl overflow-hidden border border-white/10">
            {['all', 'income', 'expense'].map(t => (
              <button key={t}
                onClick={() => dispatch({ type: 'SET_FILTERS', payload: { type: t } })}
                className={`px-3 py-2 text-xs font-medium capitalize transition-all ${
                  state.filters.type === t ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white/70 hover:bg-white/8'
                }`}
              >{t}</button>
            ))}
          </div>

          <select className="input-field appearance-none cursor-pointer"
            value={state.filters.category}
            onChange={e => dispatch({ type: 'SET_FILTERS', payload: { category: e.target.value } })}>
            <option value="all" style={{ background: '#12122e' }}>All Categories</option>
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <option key={key} value={key} style={{ background: '#12122e' }}>{cat.icon} {cat.label}</option>
            ))}
          </select>

          <select className="input-field appearance-none cursor-pointer"
            value={state.filters.month}
            onChange={e => dispatch({ type: 'SET_FILTERS', payload: { month: e.target.value } })}>
            <option value="all" style={{ background: '#12122e' }}>All Months</option>
            {MONTHS.map(m => (
              <option key={m.value} value={m.value} style={{ background: '#12122e' }}>{m.label}</option>
            ))}
          </select>

          {hasFilters && (
            <button onClick={() => dispatch({ type: 'RESET_FILTERS' })}
              className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors px-3 py-2 rounded-xl hover:bg-rose-400/10 border border-rose-400/20">
              <X size={12} /> Clear
            </button>
          )}

          <div className="flex gap-2 ml-auto">
            <button onClick={exportCSV} className="btn-ghost flex items-center gap-2">
              <Download size={14} /> Export CSV
            </button>
            
            <button
              onClick={isAdmin ? () => setModal('add') : undefined}
              disabled={!isAdmin}
              title={isAdmin ? 'Add a transaction' : 'Switch to Admin to add transactions'}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                isAdmin
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-transparent'
                  : 'bg-white/5 text-white/25 border-white/10 cursor-not-allowed'
              }`}
            >
              <Plus size={14} /> Add Transaction
            </button>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/8">
                <th className="px-6 py-4 text-left">
                  <button onClick={() => toggleSort('date')} className="label flex items-center hover:text-white/60 transition-colors">
                    Date <SortIcon field="date" />
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button onClick={() => toggleSort('description')} className="label flex items-center hover:text-white/60 transition-colors">
                    Description <SortIcon field="description" />
                  </button>
                </th>
                <th className="px-6 py-4 text-left"><span className="label">Category</span></th>
                <th className="px-6 py-4 text-left"><span className="label">Type</span></th>
                <th className="px-6 py-4 text-right">
                  <button onClick={() => toggleSort('amount')} className="label flex items-center ml-auto hover:text-white/60 transition-colors">
                    Amount <SortIcon field="amount" />
                  </button>
                </th>
                
                {isAdmin && <th className="px-6 py-4 text-right"><span className="label">Actions</span></th>}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="px-6 py-16 text-center">
                    <div className="text-4xl mb-3">🔍</div>
                    <p className="text-white/40 text-sm">No transactions found</p>
                    <p className="text-white/20 text-xs mt-1">Try adjusting your filters</p>
                  </td>
                </tr>
              ) : (
                filtered.map(t => {
                  const cat = getCategoryInfo(t.category);
                  return (
                    <tr key={t.id} className="border-b border-white/5 hover:bg-white/3 transition-colors group">
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs text-white/50">{formatDate(t.date)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-white/80 font-medium">{t.description}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="badge" style={{ background: cat.color + '20', color: cat.color }}>
                          {cat.icon} {cat.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                          {t.type === 'income' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                          {t.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`font-mono font-semibold text-sm ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                        </span>
                      </td>
                     
                      {isAdmin && (
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => setModal(t)}
                              className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-violet-400 transition-all" title="Edit">
                              <Edit2 size={13} />
                            </button>
                            <button onClick={() => setDeleteId(t.id)}
                              className="p-1.5 rounded-lg hover:bg-rose-500/10 text-white/40 hover:text-rose-400 transition-all" title="Delete">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {filtered.length > 0 && (
          <div className="px-6 py-4 border-t border-white/8 flex flex-wrap gap-4 items-center justify-between">
            <span className="text-xs text-white/30">{filtered.length} transactions shown</span>
            <div className="flex gap-6">
              <div>
                <span className="text-xs text-white/30 mr-2">Income:</span>
                <span className="font-mono text-sm font-semibold text-emerald-400">
                  {formatCurrency(filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0))}
                </span>
              </div>
              <div>
                <span className="text-xs text-white/30 mr-2">Expenses:</span>
                <span className="font-mono text-sm font-semibold text-rose-400">
                  {formatCurrency(filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0))}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-sm border border-white/10 animate-slide-up text-center">
            <div className="text-4xl mb-3">🗑️</div>
            <h3 className="font-display text-lg font-semibold mb-2">Delete Transaction?</h3>
            <p className="text-sm text-white/40 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-ghost flex-1">Cancel</button>
              <button onClick={() => handleDelete(deleteId)}
                className="flex-1 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 font-medium px-4 py-2 rounded-xl transition-all text-sm border border-rose-500/30">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

     
      {modal && (
        <TransactionModal
          transaction={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
