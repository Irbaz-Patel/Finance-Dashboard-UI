// src/components/transactions/TransactionFilters.jsx
import { useApp } from '../../context/AppContext';
import Input from '../common/Input';
import { CATEGORIES } from '../../data/mockData';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

export default function TransactionFilters() {
    const { filter, setFilter, sort, setSort } = useApp();

    const handleSortField = (field) => {
        if (sort.field === field) {
            setSort({ field, dir: sort.dir === 'asc' ? 'desc' : 'asc' });
        } else {
            setSort({ field, dir: 'desc' });
        }
    };

    return (
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            {/* Search */}
            <Input
                id="search-transactions"
                placeholder="Search by description…"
                value={filter.search}
                onChange={(e) => setFilter({ search: e.target.value })}
                icon={<SearchIcon />}
                className="flex-1 min-w-[200px]"
            />

            {/* Type filter */}
            <select
                id="type-filter"
                value={filter.type}
                onChange={(e) => setFilter({ type: e.target.value })}
                className="rounded-xl border border-surface-200 dark:border-surface-600 bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
            >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>

            {/* Category filter */}
            <select
                id="category-filter"
                value={filter.category}
                onChange={(e) => setFilter({ category: e.target.value })}
                className="rounded-xl border border-surface-200 dark:border-surface-600 bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
            >
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>

            {/* Sort */}
            <div className="flex gap-2">
                <button
                    id="sort-date"
                    onClick={() => handleSortField('date')}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all duration-150
            ${sort.field === 'date'
                            ? 'bg-primary-500 text-white border-primary-500'
                            : 'bg-white dark:bg-surface-800 text-slate-600 dark:text-slate-300 border-surface-200 dark:border-surface-600 hover:bg-surface-50 dark:hover:bg-surface-700'}`}
                >
                    Date
                    {sort.field === 'date' && (
                        <span>{sort.dir === 'asc' ? '↑' : '↓'}</span>
                    )}
                </button>
                <button
                    id="sort-amount"
                    onClick={() => handleSortField('amount')}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all duration-150
            ${sort.field === 'amount'
                            ? 'bg-primary-500 text-white border-primary-500'
                            : 'bg-white dark:bg-surface-800 text-slate-600 dark:text-slate-300 border-surface-200 dark:border-surface-600 hover:bg-surface-50 dark:hover:bg-surface-700'}`}
                >
                    Amount
                    {sort.field === 'amount' && (
                        <span>{sort.dir === 'asc' ? '↑' : '↓'}</span>
                    )}
                </button>
            </div>
        </div>
    );
}
