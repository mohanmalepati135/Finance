import { useState } from 'react';
import { Bell, Moon, Sun, User, Shield, Eye, X, Check, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';


const NOTIFICATIONS = [
  { id: 1, type: 'income', text: 'Salary credited — ₹85,000', time: '2 hours ago', read: false },
  { id: 2, type: 'expense', text: 'Rent payment due tomorrow', time: '5 hours ago', read: false },
  { id: 3, type: 'insight', text: 'You\'ve spent 80% of avg monthly budget', time: '1 day ago', read: true },
  { id: 4, type: 'income', text: 'Freelance payment received — ₹25,000', time: '2 days ago', read: true },
];

export default function Header({ title, subtitle }) {
  const { state, dispatch } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }

  function markRead(id) {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }

  function closeAll() {
    setShowNotifications(false);
    setShowAccount(false);
  }

  return (
    <>
      
      {(showNotifications || showAccount) && (
        <div className="fixed inset-0 z-30" onClick={closeAll} />
      )}

      <header className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white">{title}</h1>
          {subtitle && <p className="text-white/40 text-sm mt-1">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2 flex-wrap">

          {/* Role Switcher */}
          <div className="flex items-center gap-1 glass-lighter rounded-xl p-1 border border-white/10">
            <button
              onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                state.role === 'viewer'
                  ? 'bg-violet-500/30 text-violet-300 border border-violet-500/40'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              <Eye size={12} /> Viewer
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                state.role === 'admin'
                  ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              <Shield size={12} /> Admin
            </button>
          </div>

          

          
          <button
            onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
            className="p-2.5 rounded-xl glass-lighter hover:bg-white/10 text-white/60 hover:text-white transition-all"
            title={state.darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {state.darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div className="relative z-40">
            <button
              onClick={() => { setShowNotifications(p => !p); setShowAccount(false); }}
              className="p-2.5 rounded-xl glass-lighter hover:bg-white/10 text-white/60 hover:text-white transition-all relative"
              title="Notifications"
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-emerald-400 rounded-full text-[9px] font-bold text-black flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-slide-up">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
                  <p className="text-sm font-semibold text-white">Notifications</p>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                        Mark all read
                      </button>
                    )}
                    <button onClick={() => setShowNotifications(false)} className="text-white/40 hover:text-white transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      className={`flex items-start gap-3 px-4 py-3 border-b border-white/5 cursor-pointer transition-colors hover:bg-white/5 ${
                        !n.read ? 'bg-white/3' : ''
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        n.type === 'income' ? 'bg-emerald-500/20' :
                        n.type === 'expense' ? 'bg-rose-500/20' : 'bg-violet-500/20'
                      }`}>
                        {n.type === 'income' ? <ArrowUpRight size={14} className="text-emerald-400" /> :
                         n.type === 'expense' ? <ArrowDownRight size={14} className="text-rose-400" /> :
                         <TrendingUp size={14} className="text-violet-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs leading-relaxed ${!n.read ? 'text-white/90' : 'text-white/50'}`}>{n.text}</p>
                        <p className="text-xs text-white/30 mt-0.5">{n.time}</p>
                      </div>
                      {!n.read && <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 text-center border-t border-white/8">
                  <button className="text-xs text-violet-400 hover:text-violet-300 transition-colors">View all activity</button>
                </div>
              </div>
            )}
          </div>

          
          <div className="relative z-40">
            <button
              onClick={() => { setShowAccount(p => !p); setShowNotifications(false); }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-emerald-500 flex items-center justify-center ml-1 hover:opacity-90 transition-all hover:scale-105"
              title="Account"
            >
              <User size={15} className="text-white" />
            </button>

            
            {showAccount && (
              <div className="absolute right-0 top-12 w-64 glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-slide-up">
                
                <div className="px-4 py-4 border-b border-white/8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <User size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Demo User</p>
                    <p className="text-xs text-white/40">demo@finflow.app</p>
                  </div>
                </div>

                
                <div className="px-4 py-3 border-b border-white/8">
                  <p className="label mb-2">Current Role</p>
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium ${
                    state.role === 'admin'
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                      : 'bg-violet-500/10 border-violet-500/20 text-violet-400'
                  }`}>
                    {state.role === 'admin' ? <Shield size={12} /> : <Eye size={12} />}
                    <span className="capitalize">{state.role}</span>
                    <span className="ml-auto opacity-60">{state.role === 'admin' ? 'Full Access' : 'Read Only'}</span>
                  </div>
                </div>

                
                <div className="p-2">
                  <button
                    onClick={() => { dispatch({ type: 'TOGGLE_DARK' }); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/8 text-white/60 hover:text-white transition-all text-sm text-left"
                  >
                    {state.darkMode ? <Sun size={14} /> : <Moon size={14} />}
                    {state.darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  </button>
                  <button
                    onClick={() => {
                      dispatch({ type: 'SET_ROLE', payload: state.role === 'admin' ? 'viewer' : 'admin' });
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/8 text-white/60 hover:text-white transition-all text-sm text-left"
                  >
                    {state.role === 'admin' ? <Eye size={14} /> : <Shield size={14} />}
                    Switch to {state.role === 'admin' ? 'Viewer' : 'Admin'}
                  </button>
                </div>

                <div className="p-2 pt-0 border-t border-white/8">
                  <button
                    onClick={() => setShowAccount(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-rose-500/10 text-white/40 hover:text-rose-400 transition-all text-sm text-left"
                  >
                    <X size={14} /> Close
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </header>
    </>
  );
}
