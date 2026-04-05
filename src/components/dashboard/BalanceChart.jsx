// src/components/dashboard/BalanceChart.jsx
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Area,
    AreaChart,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { getBalanceTrend, formatCurrency } from '../../utils/helpers';
import Card from '../common/Card';

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-surface-800 border border-surface-100 dark:border-surface-700 rounded-xl p-3 shadow-lg text-sm">
            <p className="font-semibold text-slate-700 dark:text-slate-200 mb-2">{label}</p>
            {payload.map((p) => (
                <div key={p.dataKey} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-medium" style={{ color: p.color }}>{formatCurrency(p.value)}</span>
                </div>
            ))}
        </div>
    );
};

export default function BalanceChart() {
    const { transactions } = useApp();
    const data = getBalanceTrend(transactions);

    return (
        <Card>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-base font-semibold text-slate-800 dark:text-white">Balance Trend</h2>
                    <p className="text-sm text-slate-400 dark:text-slate-500">Monthly overview</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-emerald-500 inline-block rounded" />Income</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-rose-500 inline-block rounded" />Expenses</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-primary-500 inline-block rounded" />Balance</span>
                </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                    <defs>
                        <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-surface-700" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={2} fill="url(#incomeGrad)" dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                    <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expGrad)" dot={{ r: 4, fill: '#f43f5e' }} activeDot={{ r: 6 }} />
                    <Area type="monotone" dataKey="balance" name="Balance" stroke="#3b82f6" strokeWidth={2} fill="url(#balGrad)" dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                </AreaChart>
            </ResponsiveContainer>
        </Card>
    );
}
