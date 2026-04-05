// src/components/common/Button.jsx
import { motion } from 'framer-motion';

const variants = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm shadow-primary-200 dark:shadow-primary-900/30',
    secondary: 'bg-surface-100 hover:bg-surface-200 text-slate-700 dark:bg-surface-700 dark:hover:bg-surface-600 dark:text-slate-200',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white',
    ghost: 'hover:bg-surface-100 dark:hover:bg-surface-700 text-slate-600 dark:text-slate-300',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white',
};

const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-2.5 text-base',
    icon: 'p-2',
};

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    className = '',
    onClick,
    type = 'button',
}) {
    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-medium
        transition-colors duration-150 outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
        >
            {children}
        </motion.button>
    );
}
