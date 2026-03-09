import React from 'react';
import { cn } from '../../utils/cn';

const Card = React.forwardRef(({ className, children, padding = 'default', hover = false, ...props }, ref) => {
    // CDS Card standard paddings
    const paddings = {
        none: "p-0",
        sm: "p-4",
        default: "p-6",
        lg: "p-8",
    };

    return (
        <div
            ref={ref}
            className={cn(
                "rounded-[16px] border border-border bg-background shadow-none overflow-hidden transition-all duration-200",
                paddings[padding],
                hover && "hover:shadow-elevation1 hover:border-border-heavy cursor-pointer",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
});

Card.displayName = "Card";

export default Card;
