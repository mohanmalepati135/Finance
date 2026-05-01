import { useState } from 'react';
import Header from '../components/layout/Header';
import { useApp } from '../context/AppContext';
import { initialTransactions } from '../data/transactions';
import { Shield, Eye, Moon, Sun, RotateCcw, Download, Trash2, Check, Bell } from 'lucide-react';

export default function Settings() {
  const { state, dispatch } = useApp();
  const [toast, setToast] = useState(null);
  const [activeTheme, setActiveTheme] = useState('obsidian');

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function resetData() {
    dispatch({ type: 'RESET_DATA', payload: initialTransactions });
    showToast('Data reset to defaults');
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state.transactions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'finflow-transactions.json'; a.click();
    showToast('Exported successfully');
  }

  function clearAll() {
    if (window.confirm('Clear ALL transactions? This cannot be undone.')) {
      dispatch({ type: 'RESET_DATA', payload: [] });
      showToast('All transactions cleared', 'warning');
    }
  }

  const THEMES = [
    { id: 'obsidian', name: 'Obsidian', from: '#0a0a1e', to: '#12122e' },
    { id: 'slate',    name: 'Slate',    from: '#0f172a', to: '#1e293b' },
    { id: 'forest',   name: 'Forest',   from: '#052e16', to: '#14532d' },
  ];

  return (
    <div>
      <Header title="Settings" subtitle="Configure your dashboard preferences" />

      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium animate-slide-up shadow-xl ${
          toast.type === 'success'
            ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
            : 'bg-amber-500/20 border-amber-500/30 text-amber-400'
        }`}>
          <Check size={14} /> {toast.msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        
        <div className="glass rounded-2xl p-6 animate-slide-up" style={{ animationFillMode: 'both' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
              <Shield size={18} className="text-violet-400" />
            </div>
            <div>
              <p className="font-display font-semibold text-white">Role Management</p>
              <p className="text-xs text-white/40">Switch between user roles</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { role: 'admin',  label: 'Admin',  desc: 'Full access — can add, edit, and delete transactions', icon: '🔑', color: 'emerald' },
              { role: 'viewer', label: 'Viewer', desc: 'Read-only access — can view and export but not modify',  icon: '👁️', color: 'violet'  },
            ].map(r => (
              <button
                key={r.role}
                onClick={() => {
                  dispatch({ type: 'SET_ROLE', payload: r.role });
                  showToast(`Switched to ${r.label} role`);
                }}
                className={`w-full flex items-start gap-4 p-4 rounded-xl border transition-all text-left ${
                  state.role === r.role
                    ? r.color === 'emerald'
                      ? 'bg-emerald-500/15 border-emerald-500/30'
                      : 'bg-violet-500/15 border-violet-500/30'
                    : 'bg-white/3 border-white/8 hover:bg-white/6 hover:border-white/15'
                }`}
              >
                <span className="text-2xl">{r.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${
                      state.role === r.role
                        ? r.color === 'emerald' ? 'text-emerald-400' : 'text-violet-400'
                        : 'text-white/70'
                    }`}>{r.label}</span>
                    {state.role === r.role && (
                      <span className={`badge text-xs ${r.color === 'emerald' ? 'badge-income' : 'bg-violet-500/15 text-violet-400'}`}>
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/40 mt-0.5">{r.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                  state.role === r.role
                    ? r.color === 'emerald' ? 'border-emerald-400 bg-emerald-400' : 'border-violet-400 bg-violet-400'
                    : 'border-white/20'
                }`}>
                  {state.role === r.role && <Check size={11} className="text-white" />}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-xl bg-white/3 border border-white/8">
            <p className="text-xs text-white/40 leading-relaxed">
              <strong className="text-white/60">Note:</strong> This is a frontend-only RBAC demo.
              Roles are persisted locally via localStorage.
            </p>
          </div>
        </div>

        
        <div className="glass rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              {state.darkMode ? <Moon size={18} className="text-amber-400" /> : <Sun size={18} className="text-amber-400" />}
            </div>
            <div>
              <p className="font-display font-semibold text-white">Appearance</p>
              <p className="text-xs text-white/40">Customize display preferences</p>
            </div>
          </div>

          
          <button
            onClick={() => {
              dispatch({ type: 'TOGGLE_DARK' });
              showToast(state.darkMode ? 'Switched to Light Mode' : 'Switched to Dark Mode');
            }}
            className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/8 hover:bg-white/6 hover:border-white/15 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center">
                {state.darkMode ? <Moon size={16} className="text-amber-400" /> : <Sun size={16} className="text-amber-400" />}
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-white/80">
                  {state.darkMode ? 'Dark Mode' : 'Light Mode'}
                </p>
                <p className="text-xs text-white/40">
                  {state.darkMode ? 'Click to switch to light theme' : 'Click to switch to dark theme'}
                </p>
              </div>
            </div>
            
            <div className={`relative w-12 h-6 rounded-full transition-all duration-300 flex-shrink-0 ${
              state.darkMode ? 'bg-emerald-500' : 'bg-white/20'
            }`}>
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-300 ${
                state.darkMode ? 'left-6' : 'left-0.5'
              }`} />
            </div>
          </button>

          
          <div className="mt-4 p-4 rounded-xl bg-white/3 border border-white/8">
            <p className="text-sm font-medium text-white/80 mb-3">Color Theme</p>
            <div className="flex gap-3">
              {THEMES.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTheme(t.id);
                    showToast(`${t.name} theme applied`);
                  }}
                  title={t.name}
                  className={`flex-1 h-12 rounded-xl border-2 transition-all duration-200 relative overflow-hidden group ${
                    activeTheme === t.id
                      ? 'border-emerald-400 scale-105 shadow-lg shadow-emerald-500/20'
                      : 'border-white/10 hover:border-white/30 hover:scale-102'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                >
                 
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white/0 group-hover:text-white/80 transition-all duration-200 bg-black/0 group-hover:bg-black/20 rounded-xl">
                    {t.name}
                  </span>
                 
                  {activeTheme === t.id && (
                    <div className="absolute top-1 right-1 w-4 h-4 bg-emerald-400 rounded-full flex items-center justify-center">
                      <Check size={9} className="text-black" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <p className="text-xs text-white/30 mt-2">More themes coming soon</p>
          </div>
        </div>

        
        <div className="glass rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '150ms', animationFillMode: 'both' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Bell size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="font-display font-semibold text-white">Notifications</p>
              <p className="text-xs text-white/40">Manage alert preferences</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Income alerts',     desc: 'Get notified when income is received',    key: 'income',     default: true },
              { label: 'Expense alerts',    desc: 'Get notified for large expenses',         key: 'expense',    default: true },
              { label: 'Monthly summary',   desc: 'Receive monthly spending summary',        key: 'monthly',    default: false },
              { label: 'Budget warnings',   desc: 'Alert when nearing budget limits',        key: 'budget',     default: true },
            ].map((item, i) => {
              const [on, setOn] = useState(item.default);
              return (
                <div key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/8">
                  <div>
                    <p className="text-sm font-medium text-white/80">{item.label}</p>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => {
                      setOn(v => !v);
                      showToast(`${item.label} ${!on ? 'enabled' : 'disabled'}`);
                    }}
                    className={`relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0 ${on ? 'bg-emerald-500' : 'bg-white/15'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${on ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        
        <div className="glass rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
              <Trash2 size={18} className="text-rose-400" />
            </div>
            <div>
              <p className="font-display font-semibold text-white">Data Management</p>
              <p className="text-xs text-white/40">Export, reset, or clear your data</p>
            </div>
          </div>

          <div className="space-y-3">
            
            <button
              onClick={exportJSON}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/8 hover:bg-white/6 hover:border-white/15 transition-all text-left group"
            >
              <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <Download size={16} className="text-violet-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white/80">Export JSON</p>
                <p className="text-xs text-white/40">Download all {state.transactions.length} transactions</p>
              </div>
              <span className="text-xs text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">Export →</span>
            </button>

            
            <button
              onClick={resetData}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/8 hover:bg-emerald-500/8 hover:border-emerald-500/20 transition-all text-left group"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <RotateCcw size={16} className="text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white/80">Reset to Defaults</p>
                <p className="text-xs text-white/40">Restore original 71 sample transactions</p>
              </div>
              <span className="text-xs text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">Reset →</span>
            </button>

            
            <button
              onClick={clearAll}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-rose-500/5 border border-rose-500/15 hover:bg-rose-500/10 hover:border-rose-500/25 transition-all text-left group"
            >
              <div className="w-9 h-9 rounded-lg bg-rose-500/20 flex items-center justify-center">
                <Trash2 size={16} className="text-rose-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-rose-300">Clear All Data</p>
                <p className="text-xs text-white/40">Permanently remove all transactions</p>
              </div>
              <span className="text-xs text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity">Clear →</span>
            </button>
          </div>
        </div>


      </div>
    </div>
  );
}
