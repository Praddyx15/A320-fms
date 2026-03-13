import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { soundSystem } from '@/lib/soundSystem';

interface StandardButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    children: React.ReactNode;
}

export const StandardButton: React.FC<StandardButtonProps> = ({
    variant = 'primary',
    size = 'md',
    loading = false,
    children,
    className,
    disabled,
    onClick,
    ...props
}) => {
    const baseStyles = "font-mono font-medium transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";

    const variantStyles = {
        primary: "bg-display-cyan text-cockpit-background hover:bg-display-cyan/80 shadow-sm hover:shadow-cyan-glow",
        secondary: "bg-cockpit-bezel text-display-white hover:bg-cockpit-panel border border-cockpit-bezel",
        danger: "bg-display-red/20 text-display-red hover:bg-display-red hover:text-white border border-display-red",
        ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-cockpit-panel",
    };

    const sizeStyles = {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!disabled && !loading) {
            soundSystem.play('button-click');
            onClick?.(e);
        }
    };

    return (
        <button
            className={cn(
                baseStyles,
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
            disabled={disabled || loading}
            onClick={handleClick}
            {...props}
        >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
};
