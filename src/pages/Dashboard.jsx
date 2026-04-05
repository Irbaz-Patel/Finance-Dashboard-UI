// src/pages/Dashboard.jsx
import { motion } from 'framer-motion';
import SummaryCards from '../components/dashboard/SummaryCards';
import BalanceChart from '../components/dashboard/BalanceChart';
import CategoryChart from '../components/dashboard/CategoryChart';
import InsightsPanel from '../components/insights/InsightsPanel';

export default function Dashboard() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-6"
        >
            {/* Page header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">Your financial overview at a glance</p>
            </div>

            {/* Summary Cards */}
            <SummaryCards />

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
                <div className="xl:col-span-3">
                    <BalanceChart />
                </div>
                <div className="xl:col-span-2">
                    <CategoryChart />
                </div>
            </div>

            {/* Insights */}
            <div>
                <h2 className="text-base font-semibold text-slate-800 dark:text-white mb-4">Insights</h2>
                <InsightsPanel />
            </div>
        </motion.div>
    );
}
