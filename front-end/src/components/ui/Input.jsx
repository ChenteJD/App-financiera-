import React from 'react';

const Input = ({ label, id, error, className = "", ...props }) => {
    return (
        <div className="w-full space-y-2">
            {label && (
                <label htmlFor={id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-primary-dark dark:text-mint">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`flex h-10 w-full rounded-md border border-secondary/30 bg-white/50 px-3 py-2 text-sm placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-secondary/50 dark:bg-black/20 dark:text-white dark:focus:ring-primary-dark transition-all duration-200 ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="text-xs text-red-500 font-medium">{error}</p>
            )}
        </div>
    );
};

export default Input;
