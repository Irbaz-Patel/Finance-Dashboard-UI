// src/components/common/Input.jsx

export default function Input({
    label,
    id,
    type = 'text',
    value,
    onChange,
    placeholder = '',
    icon,
    className = '',
    required = false,
    min,
    max,
    step,
}) {
    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {label} {required && <span className="text-rose-500">*</span>}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {icon}
                    </span>
                )}
                <input
                    id={id}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    min={min}
                    max={max}
                    step={step}
                    className={`
            w-full rounded-xl border border-surface-200 dark:border-surface-600
            bg-white dark:bg-surface-800
            text-slate-900 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            py-2 pr-4 text-sm
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
            transition-all duration-150
            ${icon ? 'pl-9' : 'pl-4'}
          `}
                />
            </div>
        </div>
    );
}
