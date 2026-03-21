import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
    id: string;
    type: ToastType;
    title: string;
    description?: string;
    duration?: number;
}

interface ToastItemProps {
    toast: Toast;
    onClose: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onClose }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const duration = toast.duration || 3000;
        const timer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => onClose(toast.id), 200);
        }, duration);

        return () => clearTimeout(timer);
    }, [toast, onClose]);

    const icons = {
        success: CheckCircle2,
        error: AlertCircle,
        info: Info,
        warning: AlertTriangle,
    };

    const styles = {
        success: 'bg-display-green/20 border-display-green text-display-green',
        error: 'bg-display-red/20 border-display-red text-display-red',
        info: 'bg-display-cyan/20 border-display-cyan text-display-cyan',
        warning: 'bg-display-amber/20 border-display-amber text-display-amber',
    };

    const Icon = icons[toast.type];

    return (
        <div
            className={cn(
                'bg-cockpit-panel border-2 rounded-lg p-4 shadow-lg min-w-[300px] max-w-[400px]',
                'transition-all duration-200',
                styles[toast.type],
                isExiting ? 'animate-out slide-out-to-right fade-out' : 'animate-in slide-in-from-right fade-in'
            )}
        >
            <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                    <div className="font-mono font-bold text-sm mb-1">{toast.title}</div>
                    {toast.description && (
                        <div className="text-xs opacity-90 font-mono">{toast.description}</div>
                    )}
                </div>
                <button
                    onClick={() => {
                        setIsExiting(true);
                        setTimeout(() => onClose(toast.id), 200);
                    }}
                    className="text-current hover:opacity-70 transition-opacity flex-shrink-0"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

interface ToastContainerProps {
    toasts: Toast[];
    onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
            <div className="flex flex-col gap-2 pointer-events-auto">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} onClose={onClose} />
                ))}
            </div>
        </div>
    );
};

// Toast Hook
export const useToastSystem = () => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = (
        type: ToastType,
        title: string,
        description?: string,
        duration?: number
    ) => {
        const id = `toast-${Date.now()}-${Math.random()}`;
        const newToast: Toast = { id, type, title, description, duration };
        setToasts((prev) => [...prev, newToast]);
    };

    const closeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return {
        toasts,
        showToast,
        closeToast,
        success: (title: string, description?: string) => showToast('success', title, description),
        error: (title: string, description?: string) => showToast('error', title, description),
        info: (title: string, description?: string) => showToast('info', title, description),
        warning: (title: string, description?: string) => showToast('warning', title, description),
    };
};
