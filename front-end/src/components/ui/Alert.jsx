import React from 'react';

const Alert = ({ title, description, variant = 'default', className = "" }) => {
    const variants = {
        default: "bg-white/50 text-primary-dark border-secondary/30 dark:bg-gray-800 dark:border-secondary/50",
        destructive: "border-red-500/50 text-red-700 dark:border-red-500 [&>svg]:text-red-600 bg-red-50/50 dark:bg-red-900/10",
        success: "border-primary/50 text-primary-dark dark:border-primary [&>svg]:text-primary bg-mint/50 dark:bg-primary/10",
    };

    return (
        <div className={`relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground ${variants[variant]} ${className}`} role="alert">
            {variant === 'destructive' && (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line>
                </svg>
            )}
            {variant === 'success' && (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            )}
            <h5 className="mb-1 font-medium leading-none tracking-tight">{title}</h5>
            <div className="text-sm opacity-90">{description}</div>
        </div>
    );
};

export default Alert;
