// src/context/AppContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_KEY = 'financeflow_data';

// ── Actions ──────────────────────────────────────────────────────────────────
const ADD_TRANSACTION = 'ADD_TRANSACTION';
const DELETE_TRANSACTION = 'DELETE_TRANSACTION';
const SET_FILTER = 'SET_FILTER';
const SET_ROLE = 'SET_ROLE';
const TOGGLE_DARK = 'TOGGLE_DARK';
const SET_SORT = 'SET_SORT';

// ── Initial State ─────────────────────────────────────────────────────────────
const loadState = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (_) { }
    return null;
};

const defaultState = {
    transactions: mockTransactions,
    filter: {
        search: '',
        type: 'all',   // 'all' | 'income' | 'expense'
        category: 'All',
    },
    sort: {
        field: 'date',
        dir: 'desc',
    },
    role: 'Admin',    // 'Admin' | 'Viewer'
    darkMode: false,
};

const initialState = loadState() || defaultState;

// ── Reducer ───────────────────────────────────────────────────────────────────
function reducer(state, action) {
    switch (action.type) {
        case ADD_TRANSACTION:
            return { ...state, transactions: [action.payload, ...state.transactions] };

        case DELETE_TRANSACTION:
            return {
                ...state,
                transactions: state.transactions.filter((t) => t.id !== action.payload),
            };

        case SET_FILTER:
            return { ...state, filter: { ...state.filter, ...action.payload } };

        case SET_SORT:
            return { ...state, sort: action.payload };

        case SET_ROLE:
            return { ...state, role: action.payload };

        case TOGGLE_DARK:
            return { ...state, darkMode: !state.darkMode };

        default:
            return state;
    }
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    // Persist to localStorage on every state change
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) { }
    }, [state]);

    // Sync dark-mode class on <html>
    useEffect(() => {
        if (state.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [state.darkMode]);

    // ── Action helpers ──────────────────────────────────────────────────────────
    const addTransaction = (tx) => dispatch({ type: ADD_TRANSACTION, payload: tx });
    const deleteTransaction = (id) => dispatch({ type: DELETE_TRANSACTION, payload: id });
    const setFilter = (updates) => dispatch({ type: SET_FILTER, payload: updates });
    const setSort = (sort) => dispatch({ type: SET_SORT, payload: sort });
    const setRole = (role) => dispatch({ type: SET_ROLE, payload: role });
    const toggleDark = () => dispatch({ type: TOGGLE_DARK });

    // ── Derived: filtered + sorted transactions ─────────────────────────────────
    const filteredTransactions = state.transactions
        .filter((t) => {
            const matchSearch = t.description
                .toLowerCase()
                .includes(state.filter.search.toLowerCase());
            const matchType =
                state.filter.type === 'all' || t.type === state.filter.type;
            const matchCat =
                state.filter.category === 'All' || t.category === state.filter.category;
            return matchSearch && matchType && matchCat;
        })
        .sort((a, b) => {
            let A = a[state.sort.field];
            let B = b[state.sort.field];
            if (state.sort.field === 'date') {
                A = new Date(A);
                B = new Date(B);
            }
            if (A < B) return state.sort.dir === 'asc' ? -1 : 1;
            if (A > B) return state.sort.dir === 'asc' ? 1 : -1;
            return 0;
        });

    const value = {
        ...state,
        filteredTransactions,
        addTransaction,
        deleteTransaction,
        setFilter,
        setSort,
        setRole,
        toggleDark,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export const useApp = () => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
};
