import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Settings, TrendingUp, ChevronRight, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV = [
  { to: '/',             label: 'Overview',     icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/insights',     label: 'Insights',     icon: Lightbulb },
  { to: '/settings',     label: 'Settings',     icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch({ type: 'LOGOUT' });
    navigate('/login');
  }

  return (
    <aside className={`fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}
      style={{ background: 'var(--surface)', borderRight: '1px solid var(--border)', backdropFilter: 'blur(16px)' }}>

      
      <div className={`flex items-center gap-3 px-4 py-6 ${collapsed ? 'justify-center' : ''}`}
        style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-violet-500 flex items-center justify-center flex-shrink-0 glow-green">
          <TrendingUp size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="font-display font-bold text-lg leading-none" style={{ color: 'var(--text)' }}>FinFlow</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Dashboard</p>
          </div>
        )}
      </div>

      
      {!collapsed && (
        <div className="mx-3 mt-4 px-3 py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
          <p className="label mb-1">Current Role</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${state.role === 'admin' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span className="text-sm font-medium capitalize" style={{ color: 'var(--text-muted)' }}>{state.role}</span>
          </div>
        </div>
      )}

      
      {!collapsed && state.user && (
        <div className="mx-3 mt-2 px-3 py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
          <p className="label mb-1">Logged in as</p>
          <p className="text-sm font-medium truncate" style={{ color: 'var(--text)' }}>{state.user.name}</p>
          <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{state.user.email}</p>
        </div>
      )}

      
      <nav className="flex-1 px-2 pt-4 space-y-0.5">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive ? 'text-emerald-500' : ''
              } ${collapsed ? 'justify-center' : ''}`
            }
            style={({ isActive }) => ({
              background: isActive ? 'rgba(16,185,129,0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(16,185,129,0.2)' : '1px solid transparent',
              color: isActive ? '' : 'var(--text-muted)',
            })}
            title={collapsed ? label : undefined}
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? 'text-emerald-500' : ''} />
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium flex-1">{label}</span>
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-40 transition-opacity" />
                  </>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={onToggle}
        className="m-3 p-2 rounded-xl transition-all duration-200 flex items-center justify-center"
        style={{ color: 'var(--text-muted)', border: '1px solid var(--border)' }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        <ChevronRight size={16} className={`transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
      </button>
    </aside>
  );
}
