// src/components/dashboard/CategoryChart.jsx
import { PieChart, Pie, ResponsiveContainer, Tooltip, Cell, Legend } from 'recharts';
import { useApp } from '../../context/AppContext';
import { getExpensesByCategory, formatCurrency } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Card from '../common/Card';

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.06) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
        <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const entry = payload[0];
    return (
        <div className="bg-white dark:bg-surface-800 border border-surface-100 dark:border-surface-700 rounded-xl p-3 shadow-lg text-sm">
            <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: entry.payload.fill }} />
                <span className="font-semibold text-slate-700 dark:text-slate-200">{entry.name}</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">{formatCurrency(entry.value)}</p>
        </div>
    );
};

export default function CategoryChart() {
    const { transactions } = useApp();
    const data = getExpensesByCategory(transactions);

    if (!data.length) {
        return (
            <Card className="flex flex-col items-center justify-center min-h-[300px]">
                <p className="text-slate-400">No expense data yet.</p>
            </Card>
        );
    }

    return (
        <Card>
            <div className="mb-4">
                <h2 className="text-base font-semibold text-slate-800 dark:text-white">Spending by Category</h2>
                <p className="text-sm text-slate-400 dark:text-slate-500">All time breakdown</p>
            </div>
            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        innerRadius={55}
                        labelLine={false}
                        label={renderCustomLabel}
                    >
                        {data.map((entry) => (
                            <Cell
                                key={entry.category}
                                fill={CATEGORY_COLORS[entry.category] || '#94a3b8'}
                            />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        formatter={(value) => (
                            <span className="text-sm text-slate-600 dark:text-slate-300">{value}</span>
                        )}
                    />
                </PieChart>
            </ResponsiveContainer>
        </Card>
    );
}
