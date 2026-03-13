import React, { useState, useEffect } from 'react';
import { ResizablePanel as ShadcnResizablePanel } from '@/components/ui/resizable';
import { cn } from '@/lib/utils';

interface EnhancedResizablePanelProps {
    defaultSize: number;
    minSize?: number;
    maxSize?: number;
    storageKey?: string;
    className?: string;
    children: React.ReactNode;
    onResize?: (size: number) => void;
}

export const EnhancedResizablePanel: React.FC<EnhancedResizablePanelProps> = ({
    defaultSize,
    minSize,
    maxSize,
    storageKey,
    className,
    children,
    onResize,
}) => {
    const [size, setSize] = useState<number>(() => {
        if (storageKey) {
            const stored = localStorage.getItem(storageKey);
            return stored ? parseFloat(stored) : defaultSize;
        }
        return defaultSize;
    });

    useEffect(() => {
        if (storageKey) {
            localStorage.setItem(storageKey, size.toString());
        }
        onResize?.(size);
    }, [size, storageKey, onResize]);

    const handleDoubleClick = () => {
        setSize(defaultSize);
    };

    return (
        <ShadcnResizablePanel
            defaultSize={size}
            minSize={minSize}
            maxSize={maxSize}
            className={cn('transition-all duration-200', className)}
            onResize={(newSize) => setSize(newSize)}
            onDoubleClick={handleDoubleClick}
        >
            {children}
        </ShadcnResizablePanel>
    );
};

// Enhanced ResizableHandle with visual feedback
interface EnhancedResizableHandleProps {
    className?: string;
    withHandle?: boolean;
}

export const EnhancedResizableHandle: React.FC<EnhancedResizableHandleProps> = ({
    className,
    withHandle = true,
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    return (
        <div
            className={cn(
                'relative bg-cockpit-border hover:bg-cockpit-primary transition-all duration-200',
                isDragging && 'bg-display-cyan',
                isHovered && !isDragging && 'bg-cockpit-primary/50',
                withHandle && 'w-1',
                className
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
        >
            {withHandle && (
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 flex items-center justify-center">
                    <div className={cn(
                        'w-1 h-8 rounded-full transition-all duration-200',
                        isDragging ? 'bg-display-cyan h-12' : isHovered ? 'bg-cockpit-primary h-10' : 'bg-transparent'
                    )} />
                </div>
            )}
        </div>
    );
};
