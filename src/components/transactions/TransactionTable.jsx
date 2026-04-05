// src/components/transactions/TransactionTable.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Button from '../common/Button';

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

function EmptyState() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 gap-4"
        >
            <div className="text-5xl">📭</div>
            <div className="text-center">
                <p className="font-semibold text-slate-700 dark:text-slate-200">No transactions found</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Try adjusting your filters</p>
            </div>
        </motion.div>
    );
}

export default function TransactionTable() {
    const { filteredTransactions, deleteTransaction, role } = useApp();

    return (
        <div className="overflow-x-auto rounded-2xl border border-surface-100 dark:border-surface-700">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-surface-50 dark:bg-surface-800/60 border-b border-surface-100 dark:border-surface-700">
                        {['Date', 'Description', 'Category', 'Type', 'Amount', ...(role === 'Admin' ? ['Action'] : [])].map((h) => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <AnimatePresence mode="popLayout">
                        {filteredTransactions.length === 0 ? (
                            <tr>
                                <td colSpan={role === 'Admin' ? 6 : 5}>
                                    <EmptyState />
                                </td>
                            </tr>
                        ) : (
                            filteredTransactions.map((tx, i) => (
                                <motion.tr
                                    key={tx.id}
                                    layout
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    transition={{ delay: i * 0.03 }}
                                    className="border-b border-surface-50 dark:border-surface-700/50 hover:bg-surface-50/50 dark:hover:bg-surface-800/40 transition-colors duration-100"
                                >
                                    <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                        {formatDate(tx.date)}
                                    </td>
                                    <td className="px-4 py-3.5 font-medium text-slate-800 dark:text-slate-100">
                                        {tx.description}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <span
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white"
                                            style={{ background: CATEGORY_COLORS[tx.category] || '#94a3b8' }}
                                        >
                                            {tx.category}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {tx.type === 'income' ? (
                                            <span className="income-badge">Income</span>
                                        ) : (
                                            <span className="expense-badge">Expense</span>
                                        )}
                                    </td>
                                    <td className={`px-4 py-3.5 font-semibold whitespace-nowrap
                    ${tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
                                    >
                                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                                    </td>
                                    {role === 'Admin' && (
                                        <td className="px-4 py-3.5">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => deleteTransaction(tx.id)}
                                                className="text-slate-400 hover:text-rose-500"
                                            >
                                                <TrashIcon />
                                            </Button>
                                        </td>
                                    )}
                                </motion.tr>
                            ))
                        )}
                    </AnimatePresence>
                </tbody>
            </table>
        </div>
    );
}
