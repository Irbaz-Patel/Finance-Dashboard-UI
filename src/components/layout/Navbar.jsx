// src/components/layout/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

export default function Navbar({ onMenuClick }) {
    const { darkMode, toggleDark, role, setRole } = useApp();
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Dashboard' },
        { path: '/transactions', label: 'Transactions' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-surface-900/80 backdrop-blur-md border-b border-surface-100 dark:border-surface-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <button
                            id="menu-toggle"
                            onClick={onMenuClick}
                            className="lg:hidden p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-slate-600 dark:text-slate-300"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-blue-400 flex items-center justify-center">
                                <span className="text-white font-bold text-sm">FF</span>
                            </div>
                            <span className="font-bold text-lg text-slate-900 dark:text-white hidden sm:block">
                                Finance<span className="text-primary-500">Flow</span>
                            </span>
                        </div>
                    </div>

                    {/* Nav Links - Desktop */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-150
                  ${location.pathname === link.path
                                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-surface-100 dark:hover:bg-surface-800'}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right Controls */}
                    <div className="flex items-center gap-3">
                        {/* Role Switcher */}
                        <select
                            id="role-switcher"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="text-sm rounded-xl border border-surface-200 dark:border-surface-600 bg-white dark:bg-surface-800 text-slate-700 dark:text-slate-200 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                        >
                            <option value="Admin">👑 Admin</option>
                            <option value="Viewer">👁 Viewer</option>
                        </select>

                        {/* Dark Mode Toggle */}
                        <Button variant="ghost" size="icon" onClick={toggleDark} id="dark-mode-toggle">
                            {darkMode ? <SunIcon /> : <MoonIcon />}
                        </Button>

                        {/* Role badge */}
                        <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
              ${role === 'Admin'
                                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-current inline-block" />
                            {role}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
