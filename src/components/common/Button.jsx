import React from 'react';
import { cn } from '../../utils/cn';

const Button = React.forwardRef(({
    className,
    variant = 'primary',
    size = 'default',
    loading = false,
    block = false,
    transparent = false,
    children,
    ...props
}, ref) => {
    // CDS base styles: no text decoration, inline-flex, center content, font-weight 600, no outline, no text transform
    const baseStyles = "inline-flex items-center justify-center font-semibold whitespace-nowrap appearance-none outline-none relative transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none";

    // CDS variants map perfectly to our injected CSS variables
    // Primary: bgPrimary, color: fgInverse
    // Secondary: bgSecondary, color: fg
    // Tertiary: bgInverse, color: fgInverse
    const variants = {
        primary: transparent
            ? "bg-transparent text-primary hover:bg-background-alternate"
            : "bg-primary text-text-inverse hover:bg-primary-hover active:bg-primary-pressed",

        secondary: transparent
            ? "bg-transparent text-text-main hover:bg-background-alternate"
            : "bg-surface text-text-main hover:bg-surface-hover active:bg-background-overlay",

        tertiary: transparent
            ? "bg-transparent text-text-main hover:bg-background-alternate"
            : "bg-background-inverse text-text-inverse hover:opacity-90",

        positive: transparent
            ? "bg-transparent text-success hover:bg-success-wash"
            : "bg-success text-text-inverse hover:opacity-90",

        negative: transparent
            ? "bg-transparent text-error hover:bg-error-wash"
            : "bg-error text-text-inverse hover:opacity-90",

        // Supporting legacy types from the clone
        outline: "border-[1px] border-border text-text-main hover:border-text-muted hover:bg-background-alternate",
        ghost: "bg-transparent text-text-main hover:bg-background-alternate",
        link: "bg-transparent text-primary hover:text-primary-hover underline-offset-4 hover:underline p-0",
        navbar: "bg-transparent text-text-main hover:text-primary transition-colors duration-200"
    };

    // CDS precise sizing
    // standard height = 56px, compact height = 40px
    // standard radius = 56px (radius-900), compact radius = 40px (radius-700)
    const sizes = {
        default: "h-[56px] px-4 min-w-[100px] text-base rounded-[56px]",
        compact: "h-[40px] px-2 text-sm rounded-[40px]",
        // legacy map
        sm: "h-[40px] px-2 text-sm rounded-[40px]",
        lg: "h-[64px] px-8 text-lg rounded-[64px]",
        icon: "h-10 w-10 rounded-full",
        none: "p-0 rounded-none"
    };

    return (
        <button
            ref={ref}
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size === 'sm' ? 'compact' : size],
                block && "flex w-full whitespace-normal",
                className
            )}
            disabled={loading || props.disabled}
            {...props}
        >
            {loading && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            )}
            <span className={cn("relative", loading && "invisible")}>
                {children}
            </span>
        </button>
    );
});

Button.displayName = "Button";

export default Button;
