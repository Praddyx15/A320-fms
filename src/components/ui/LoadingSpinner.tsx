import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
    className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
    size = 'md',
    text = 'LOADING...',
    className,
}) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    const textSizes = {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
    };

    return (
        <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
            <Loader2 className={cn('animate-spin text-display-cyan', sizeClasses[size])} />
            {text && (
                <div className={cn('text-display-cyan font-mono tracking-wider', textSizes[size])}>
                    {text}
                </div>
            )}
        </div>
    );
};

interface LoadingOverlayProps {
    show: boolean;
    text?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
    show,
    text = 'LOADING...',
}) => {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
            <div className="bg-cockpit-panel border-2 border-display-cyan rounded-lg p-8 shadow-2xl shadow-cyan-500/20">
                <LoadingSpinner size="lg" text={text} />
            </div>
        </div>
    );
};
