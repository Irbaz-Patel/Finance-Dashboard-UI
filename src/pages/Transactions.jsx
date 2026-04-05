// src/pages/Transactions.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionTable from '../components/transactions/TransactionTable';
import AddTransactionModal from '../components/transactions/AddTransactionModal';
import Button from '../components/common/Button';

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
);

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

export default function Transactions() {
    const { role, filteredTransactions, transactions } = useApp();
    const [modalOpen, setModalOpen] = useState(false);

    // CSV export
    const exportCSV = () => {
        const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
        const rows = filteredTransactions.map((t) => [
            t.date,
            `"${t.description}"`,
            t.category,
            t.type,
            t.amount,
        ]);
        const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'financeflow_transactions.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-6"
        >
            {/* Page header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Transactions</h1>
                    <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
                        {filteredTransactions.length} of {transactions.length} transactions
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button id="export-csv" variant="secondary" size="md" onClick={exportCSV}>
                        <DownloadIcon />
                        Export CSV
                    </Button>
                    {role === 'Admin' && (
                        <Button id="add-transaction-btn" variant="primary" size="md" onClick={() => setModalOpen(true)}>
                            <PlusIcon />
                            Add Transaction
                        </Button>
                    )}
                </div>
            </div>

            {/* Viewer Read-only notice */}
            {role === 'Viewer' && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 text-amber-700 dark:text-amber-400 text-sm">
                    <span className="text-lg">👁</span>
                    <span>You are in <strong>Viewer</strong> mode. Switch to Admin to add or delete transactions.</span>
                </div>
            )}

            {/* Table card */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-100 dark:border-surface-700 shadow-sm overflow-hidden">
                {/* Filters */}
                <div className="p-4 border-b border-surface-100 dark:border-surface-700">
                    <TransactionFilters />
                </div>

                {/* Table */}
                <TransactionTable />
            </div>

            {/* Modal */}
            <AddTransactionModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </motion.div>
    );
}
