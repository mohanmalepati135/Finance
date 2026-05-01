import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';
import { generateId } from '../../utils/helpers';

const EMPTY = {
  description: '', amount: '', type: 'expense', category: 'food', date: new Date().toISOString().slice(0, 10),
};

export default function TransactionModal({ transaction, onClose }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(transaction ? {
    ...transaction, amount: String(transaction.amount)
  } : EMPTY);
  const [errors, setErrors] = useState({});

  const isEdit = !!transaction;

  function validate() {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Must be positive number';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    const payload = { ...form, amount: Number(form.amount), id: isEdit ? form.id : generateId() };
    dispatch({ type: isEdit ? 'EDIT_TRANSACTION' : 'ADD_TRANSACTION', payload });
    onClose();
  }

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  }

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-2xl w-full max-w-md p-6 animate-slide-up border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg font-semibold text-white">
            {isEdit ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/8 text-white/50 hover:text-white transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          
          <div>
            <label className="label mb-2 block">Description</label>
            <input
              className={`input-field w-full ${errors.description ? 'border-rose-400/60' : ''}`}
              placeholder="e.g. Grocery Shopping"
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
            {errors.description && <p className="text-xs text-rose-400 mt-1">{errors.description}</p>}
          </div>

          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label mb-2 block">Amount (₹)</label>
              <input
                type="number"
                className={`input-field w-full ${errors.amount ? 'border-rose-400/60' : ''}`}
                placeholder="0"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
              />
              {errors.amount && <p className="text-xs text-rose-400 mt-1">{errors.amount}</p>}
            </div>
            <div>
              <label className="label mb-2 block">Type</label>
              <div className="flex gap-2">
                {['income', 'expense'].map(t => (
                  <button
                    key={t}
                    onClick={() => set('type', t)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                      form.type === t
                        ? t === 'income'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-white/5 text-white/40 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          
          <div>
            <label className="label mb-2 block">Category</label>
            <select
              className="input-field w-full appearance-none cursor-pointer"
              value={form.category}
              onChange={e => set('category', e.target.value)}
            >
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <option key={key} value={key} style={{ background: '#12122e' }}>
                  {cat.icon} {cat.label}
                </option>
              ))}
            </select>
          </div>

          
          <div>
            <label className="label mb-2 block">Date</label>
            <input
              type="date"
              className={`input-field w-full ${errors.date ? 'border-rose-400/60' : ''}`}
              value={form.date}
              onChange={e => set('date', e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
          <button onClick={handleSubmit} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <Save size={14} />
            {isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
