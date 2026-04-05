// src/utils/helpers.js

/**
 * Format a number as currency string
 */
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(amount);
};

/**
 * Format a date string to readable format
 */
export const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

/**
 * Get short month-year string from date
 */
export const getMonthYear = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
    });
};

/**
 * Calculate total income from transactions
 */
export const getTotalIncome = (transactions) =>
    transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

/**
 * Calculate total expenses from transactions
 */
export const getTotalExpenses = (transactions) =>
    transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

/**
 * Calculate balance (income - expenses)
 */
export const getBalance = (transactions) =>
    getTotalIncome(transactions) - getTotalExpenses(transactions);

/**
 * Group transactions by month and compute cumulative balances per month
 */
export const getBalanceTrend = (transactions) => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    const monthMap = {};
    sorted.forEach((t) => {
        const key = getMonthYear(t.date);
        if (!monthMap[key]) monthMap[key] = { income: 0, expenses: 0 };
        if (t.type === 'income') monthMap[key].income += t.amount;
        else monthMap[key].expenses += t.amount;
    });

    return Object.entries(monthMap).map(([month, data]) => ({
        month,
        income: parseFloat(data.income.toFixed(2)),
        expenses: parseFloat(data.expenses.toFixed(2)),
        balance: parseFloat((data.income - data.expenses).toFixed(2)),
    }));
};

/**
 * Group expenses by category
 */
export const getExpensesByCategory = (transactions) => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const categoryMap = {};
    expenses.forEach((t) => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });
    return Object.entries(categoryMap).map(([category, value]) => ({
        category,
        value: parseFloat(value.toFixed(2)),
    }));
};

/**
 * Get the current month and last month totals for expenses
 */
export const getMonthlyExpenseComparison = (transactions) => {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();

    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonth = lastMonthDate.getMonth();
    const lastYear = lastMonthDate.getFullYear();

    const thisMonthExp = transactions
        .filter((t) => {
            const d = new Date(t.date);
            return t.type === 'expense' && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
        })
        .reduce((s, t) => s + t.amount, 0);

    const lastMonthExp = transactions
        .filter((t) => {
            const d = new Date(t.date);
            return t.type === 'expense' && d.getMonth() === lastMonth && d.getFullYear() === lastYear;
        })
        .reduce((s, t) => s + t.amount, 0);

    const diff = thisMonthExp - lastMonthExp;
    const pct = lastMonthExp ? ((diff / lastMonthExp) * 100).toFixed(1) : 0;

    return { thisMonthExp, lastMonthExp, diff, pct };
};

/**
 * Get highest spending category
 */
export const getHighestCategory = (transactions) => {
    const byCategory = getExpensesByCategory(transactions);
    if (!byCategory.length) return null;
    return byCategory.reduce((max, cur) => (cur.value > max.value ? cur : max));
};

/**
 * Generate a simple unique ID
 */
export const generateId = () => Math.floor(Math.random() * 1_000_000) + Date.now();

/**
 * Sort comparator factory
 */
export const sortBy = (field, dir = 'desc') => (a, b) => {
    let valA = a[field];
    let valB = b[field];
    if (field === 'date') {
        valA = new Date(valA);
        valB = new Date(valB);
    }
    if (valA < valB) return dir === 'asc' ? -1 : 1;
    if (valA > valB) return dir === 'asc' ? 1 : -1;
    return 0;
};
