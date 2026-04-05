// src/components/insights/InsightsPanel.jsx
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import {
    getHighestCategory,
    getMonthlyExpenseComparison,
    formatCurrency,
    getTotalExpenses,
} from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Card from '../common/Card';

const TrendArrow = ({ diff }) => {
    if (diff === 0) return <span className="text-slate-400">→ No change</span>;
    return diff > 0 ? (
        <span className="text-rose-500 flex items-center gap-1">
            ↑ {Math.abs(diff).toFixed(1)}% vs last month
        </span>
    ) : (
        <span className="text-emerald-500 flex items-center gap-1">
            ↓ {Math.abs(diff).toFixed(1)}% vs last month
        </span>
    );
};

export default function InsightsPanel() {
    const { transactions } = useApp();

    const highestCat = getHighestCategory(transactions);
    const { thisMonthExp, lastMonthExp, pct } = getMonthlyExpenseComparison(transactions);
    const totalExp = getTotalExpenses(transactions);

    const insights = [
        {
            id: 'highest-cat',
            label: 'Highest Spending Category',
            value: highestCat?.category ?? 'N/A',
            sub: highestCat ? formatCurrency(highestCat.value) + ' total' : 'No expenses',
            color: highestCat ? CATEGORY_COLORS[highestCat.category] || '#3b82f6' : '#94a3b8',
            icon: '🏆',
        },
        {
            id: 'this-month',
            label: 'Expenses This Month',
            value: formatCurrency(thisMonthExp),
            sub: <TrendArrow diff={Number(pct)} />,
            color: '#f43f5e',
            icon: '📅',
        },
        {
            id: 'last-month',
            label: 'Last Month Expenses',
            value: formatCurrency(lastMonthExp),
            sub: 'Previous period',
            color: '#8b5cf6',
            icon: '🗓️',
        },
        {
            id: 'total-exp',
            label: 'Total Expenses (All Time)',
            value: formatCurrency(totalExp),
            sub: `${transactions.filter((t) => t.type === 'expense').length} transactions`,
            color: '#f59e0b',
            icon: '💸',
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {insights.map((item, i) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -2 }}
                >
                    <Card className="flex flex-col gap-3 h-full">
                        <div className="flex items-center justify-between">
                            <span className="text-2xl">{item.icon}</span>
                            <span
                                className="text-xs font-semibold px-2 py-1 rounded-full text-white"
                                style={{ background: item.color }}
                            >
                                Insight
                            </span>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                                {item.label}
                            </p>
                            <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1 truncate">
                                {item.value}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.sub}</p>
                        </div>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
}
