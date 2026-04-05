// src/components/common/Card.jsx
import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = false, onClick }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={hover ? { y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' } : {}}
            onClick={onClick}
            className={`bg-white dark:bg-surface-800 rounded-2xl shadow-sm border border-surface-100 dark:border-surface-700 p-6 ${hover ? 'cursor-pointer' : ''} ${className}`}
        >
            {children}
        </motion.div>
    );
}
