import React from 'react';
import { InterfaceModeSelector } from './InterfaceModeSelector';
import { SoundSettings } from '@/components/ui/SoundSettings';
import { SaveLoadFlight } from '@/components/ui/SaveLoadFlight';
import { KeyboardShortcutsGuide, useKeyboardShortcuts } from '@/components/ui/KeyboardShortcutsGuide';
import { Keyboard } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StandardHeaderProps {
    title: string;
    subtitle?: string;
    showClock?: boolean;
    showStatusIndicator?: boolean;
    className?: string;
}

export const StandardHeader: React.FC<StandardHeaderProps> = ({
    title,
    subtitle,
    showClock = true,
    showStatusIndicator = true,
    className,
}) => {
    const [currentTime, setCurrentTime] = React.useState(new Date());
    const [showShortcuts, setShowShortcuts] = React.useState(false);

    // Enable global keyboard shortcuts
    useKeyboardShortcuts();

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Listen for Ctrl+K to open shortcuts
    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setShowShortcuts(true);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const formatUTC = (date: Date) => {
        return date.toISOString().slice(11, 19);
    };

    return (
        <header
            className={cn(
                "h-12 bg-cockpit-panel border-b border-cockpit-bezel flex items-center justify-between px-4 flex-shrink-0",
                className
            )}
        >
            <div className="flex items-center gap-3">
                {showStatusIndicator && (
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                )}
                <h1 className="text-white font-mono text-sm font-bold tracking-wider">
                    {title}
                </h1>
                {subtitle && (
                    <span className="text-xs text-gray-500 font-mono">
                        | {subtitle}
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2">
                {showClock && (
                    <div className="text-xs text-display-cyan font-mono">
                        UTC {formatUTC(currentTime)}
                    </div>
                )}
                <SaveLoadFlight />
                <button
                    onClick={() => setShowShortcuts(true)}
                    className="p-2 hover:bg-cockpit-bezel rounded transition-colors"
                    title="Keyboard Shortcuts (Ctrl+K)"
                >
                    <Keyboard className="w-5 h-5 text-display-cyan" />
                </button>
                <SoundSettings />
                <InterfaceModeSelector />
            </div>

            <KeyboardShortcutsGuide
                isOpen={showShortcuts}
                onClose={() => setShowShortcuts(false)}
            />
        </header>
    );
};
