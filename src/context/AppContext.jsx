import { createContext, useContext, useReducer, useEffect } from 'react';
import { initialTransactions } from '../data/transactions';

const AppContext = createContext(null);
const STORAGE_KEY = 'finflow_state';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
}

const defaultState = {
  transactions: initialTransactions,
  role: 'admin',
  darkMode: true,
  filters: { search: '', type: 'all', category: 'all', month: 'all' },
  sort: { field: 'date', direction: 'desc' },
  isLoggedIn: false,
  user: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isLoggedIn: true, user: action.payload };
    case 'LOGOUT':
      return { ...state, isLoggedIn: false, user: null };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'RESET_DATA':
      return { ...state, transactions: action.payload };
    case 'RESET_FILTERS':
      return { ...state, filters: defaultState.filters };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const saved = loadState();
  const [state, dispatch] = useReducer(reducer, saved || defaultState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}

export function useFilteredTransactions() {
  const { state } = useApp();
  const { transactions, filters, sort } = state;

  let result = transactions.filter(t => {
    const matchSearch = !filters.search ||
      t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      t.category.toLowerCase().includes(filters.search.toLowerCase());
    const matchType = filters.type === 'all' || t.type === filters.type;
    const matchCategory = filters.category === 'all' || t.category === filters.category;
    const matchMonth = filters.month === 'all' || t.date.startsWith(filters.month);
    return matchSearch && matchType && matchCategory && matchMonth;
  });

  return [...result].sort((a, b) => {
    let aVal = a[sort.field];
    let bVal = b[sort.field];
    if (sort.field === 'date') { aVal = new Date(aVal); bVal = new Date(bVal); }
    if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1;
    return 0;
  });
}

export function useSummary() {
  const { state } = useApp();
  const txns = state.transactions;
  const totalIncome = txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = txns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { totalIncome, totalExpenses, balance: totalIncome - totalExpenses };
}
