// src/components/dashboard/SummaryCards.jsx
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { formatCurrency, getTotalIncome, getTotalExpenses, getBalance } from '../../utils/helpers';

const cards = [
    {
        id: 'balance',
        label: 'Total Balance',
        getValue: getBalance,
        icon: '💰',
        gradient: 'from-primary-500 to-blue-400',
        bg: 'bg-gradient-to-br from-primary-500 to-blue-400',
        positive: true,
    },
    {
        id: 'income',
        label: 'Total Income',
        getValue: getTotalIncome,
        icon: '📈',
        gradient: 'from-emerald-500 to-teal-400',
        bg: 'bg-gradient-to-br from-emerald-500 to-teal-400',
        positive: true,
    },
    {
        id: 'expenses',
        label: 'Total Expenses',
        getValue: getTotalExpenses,
        icon: '📉',
        gradient: 'from-rose-500 to-pink-400',
        bg: 'bg-gradient-to-br from-rose-500 to-pink-400',
        positive: false,
    },
];

export default function SummaryCards() {
    const { transactions } = useApp();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cards.map((card, i) => {
                const value = card.getValue(transactions);
                return (
                    <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.35 }}
                        whileHover={{ y: -3 }}
                        className="relative overflow-hidden rounded-2xl shadow-sm"
                    >
                        <div className={`${card.bg} p-6 text-white`}>
                            {/* Background decoration */}
                            <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10" />
                            <div className="absolute -right-2 top-8 w-12 h-12 rounded-full bg-white/10" />

                            <div className="relative">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm font-medium opacity-90">{card.label}</span>
                                    <span className="text-2xl">{card.icon}</span>
                                </div>
                                <p className="text-3xl font-bold tracking-tight">{formatCurrency(value)}</p>
                                <div className="mt-2 flex items-center gap-1 text-xs opacity-75">
                                    <span>All time</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
