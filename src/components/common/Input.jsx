import React from 'react';
import { cn } from '../../utils/cn';

const Input = React.forwardRef(({
    className,
    label,
    error,
    id,
    variant = 'default',
    ...props
}, ref) => {
    const inputId = id || React.useId();

    // CDS precise sizing (default 56px, compact 48px or 40px but typically 56px for main forms)
    // CDS styling uses heavy line color for borders, primary for focus, and thick box-shadow on focus

    return (
        <div className="w-full flex flex-col gap-[4px] relative">
            {label && (
                <label
                    htmlFor={inputId}
                    className={cn(
                        "text-[14px] font-semibold text-text-main",
                        error && "text-error"
                    )}
                >
                    {label}
                </label>
            )}
            <div className="relative flex w-full">
                <input
                    id={inputId}
                    ref={ref}
                    className={cn(
                        "flex w-full h-[56px] px-4 py-2 text-base rounded-[8px] bg-background outline-none transition-all duration-200",
                        "border-[1px] border-border-heavy placeholder:text-text-muted",
                        "focus:border-primary focus:ring-[1px] focus:ring-primary focus:shadow-[0_0_0_1px_var(--color-primary)]",
                        "disabled:opacity-50 disabled:pointer-events-none disabled:bg-background-alternate disabled:border-border",
                        error && "border-error focus:border-error focus:ring-error focus:shadow-[0_0_0_1px_var(--color-error)]",
                        variant === 'secondary' && "bg-background-alternate border-transparent focus:bg-background focus:border-primary",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-[13px] text-error mt-0.5">{error}</p>
            )}
        </div>
    );
});

Input.displayName = "Input";

export default Input;
