// src/components/transactions/AddTransactionModal.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { generateId } from '../../utils/helpers';
import { CATEGORIES } from '../../data/mockData';
import Button from '../common/Button';
import Input from '../common/Input';

const CATEGORIES_NO_ALL = CATEGORIES.filter((c) => c !== 'All');

export default function AddTransactionModal({ open, onClose }) {
    const { addTransaction } = useApp();

    const [form, setForm] = useState({
        description: '',
        amount: '',
        category: 'Food',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
    });
    const [errors, setErrors] = useState({});

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const validate = () => {
        const errs = {};
        if (!form.description.trim()) errs.description = 'Description is required';
        if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
            errs.amount = 'Enter a valid positive amount';
        if (!form.date) errs.date = 'Date is required';
        return errs;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        addTransaction({
            id: generateId(),
            description: form.description.trim(),
            amount: parseFloat(Number(form.amount).toFixed(2)),
            category: form.category,
            type: form.type,
            date: form.date,
        });
        setForm({ description: '', amount: '', category: 'Food', type: 'expense', date: new Date().toISOString().split('T')[0] });
        setErrors({});
        onClose();
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                    />
                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="fixed z-50 inset-x-4 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2 top-1/2 -translate-y-1/2 w-full sm:max-w-md"
                    >
                        <div className="bg-white dark:bg-surface-800 rounded-2xl shadow-2xl overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 dark:border-surface-700">
                                <div>
                                    <h2 className="text-base font-semibold text-slate-800 dark:text-white">Add Transaction</h2>
                                    <p className="text-xs text-slate-400 dark:text-slate-500">Admin access required</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 text-slate-400 transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
                                {/* Type toggle */}
                                <div>
                                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300 block mb-1.5">Type</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['income', 'expense'].map((t) => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => setForm((f) => ({ ...f, type: t }))}
                                                className={`py-2 rounded-xl text-sm font-semibold capitalize border-2 transition-all duration-150
                          ${form.type === t
                                                        ? t === 'income'
                                                            ? 'bg-emerald-500 text-white border-emerald-500'
                                                            : 'bg-rose-500 text-white border-rose-500'
                                                        : 'border-surface-200 dark:border-surface-600 text-slate-500 dark:text-slate-400 hover:border-surface-300'}`}
                                            >
                                                {t === 'income' ? '📈 Income' : '📉 Expense'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <Input
                                        id="tx-description"
                                        label="Description"
                                        value={form.description}
                                        onChange={set('description')}
                                        placeholder="e.g. Grocery Store"
                                        required
                                    />
                                    {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
                                </div>

                                {/* Amount */}
                                <div>
                                    <Input
                                        id="tx-amount"
                                        label="Amount (USD)"
                                        type="number"
                                        value={form.amount}
                                        onChange={set('amount')}
                                        placeholder="0.00"
                                        min="0.01"
                                        step="0.01"
                                        required
                                    />
                                    {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
                                </div>

                                {/* Category */}
                                <div>
                                    <label htmlFor="tx-category" className="text-sm font-medium text-slate-600 dark:text-slate-300 block mb-1">Category</label>
                                    <select
                                        id="tx-category"
                                        value={form.category}
                                        onChange={set('category')}
                                        className="w-full rounded-xl border border-surface-200 dark:border-surface-600 bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        {CATEGORIES_NO_ALL.map((c) => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Date */}
                                <div>
                                    <Input
                                        id="tx-date"
                                        label="Date"
                                        type="date"
                                        value={form.date}
                                        onChange={set('date')}
                                        required
                                    />
                                    {errors.date && <p className="text-xs text-rose-500 mt-1">{errors.date}</p>}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-2">
                                    <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                                        Cancel
                                    </Button>
                                    <Button type="submit" variant="primary" className="flex-1">
                                        Add Transaction
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
