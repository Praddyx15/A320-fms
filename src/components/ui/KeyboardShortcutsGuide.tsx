import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Keyboard, Command } from 'lucide-react';
import { StandardModal } from '@/components/ui/StandardModal';
import { StandardButton } from '@/components/ui/StandardButton';

interface KeyboardShortcut {
    category: string;
    shortcuts: {
        keys: string;
        description: string;
        icon?: string;
    }[];
}

const SHORTCUTS: KeyboardShortcut[] = [
    {
        category: 'Interface Modes',
        shortcuts: [
            { keys: 'F1', description: 'Full Cockpit View', icon: '🖥️' },
            { keys: 'F2', description: 'MCDU Focus Mode', icon: '📱' },
            { keys: 'F3', description: 'Instrument Panel', icon: '📊' },
            { keys: 'F4', description: 'Pedestal View', icon: '🎛️' },
            { keys: 'F5', description: 'Overhead Panel', icon: '⬆️' },
            { keys: 'F6', description: 'Split View Mode', icon: '⚡' },
            { keys: 'F7', description: 'Custom Layout', icon: '🎨' },
        ],
    },
    {
        category: 'Flight Controls',
        shortcuts: [
            { keys: '↑', description: 'Pitch Down (Yoke)', icon: '✈️' },
            { keys: '↓', description: 'Pitch Up (Yoke)', icon: '✈️' },
            { keys: '←', description: 'Roll Left (Yoke)', icon: '✈️' },
            { keys: '→', description: 'Roll Right (Yoke)', icon: '✈️' },
            { keys: 'Q', description: 'Rudder Left', icon: '🦶' },
            { keys: 'E', description: 'Rudder Right', icon: '🦶' },
            { keys: 'W', description: 'Throttle Up', icon: '🎚️' },
            { keys: 'S', description: 'Throttle Down', icon: '🎚️' },
        ],
    },
    {
        category: 'Autopilot',
        shortcuts: [
            { keys: 'A', description: 'Toggle Autopilot', icon: '🤖' },
            { keys: 'Shift + A', description: 'Autopilot Disconnect', icon: '⚠️' },
            { keys: 'H', description: 'HDG/TRK Mode', icon: '🧭' },
            { keys: 'V', description: 'V/S Mode', icon: '📈' },
            { keys: 'L', description: 'LOC Mode', icon: '📡' },
            { keys: 'G', description: 'APP Mode', icon: '🛬' },
        ],
    },
    {
        category: 'Navigation',
        shortcuts: [
            { keys: 'N', description: 'Next Waypoint', icon: '📍' },
            { keys: 'P', description: 'Previous Waypoint', icon: '📍' },
            { keys: 'D', description: 'Direct To', icon: '➡️' },
            { keys: 'M', description: 'Open MCDU', icon: '💻' },
        ],
    },
    {
        category: 'Display Controls',
        shortcuts: [
            { keys: 'Ctrl + +', description: 'Zoom In', icon: '🔍' },
            { keys: 'Ctrl + -', description: 'Zoom Out', icon: '🔍' },
            { keys: 'Ctrl + 0', description: 'Reset Zoom', icon: '🔍' },
            { keys: 'F11', description: 'Fullscreen', icon: '⛶' },
        ],
    },
    {
        category: 'General',
        shortcuts: [
            { keys: 'Ctrl + S', description: 'Save Flight', icon: '💾' },
            { keys: 'Ctrl + O', description: 'Load Flight', icon: '📂' },
            { keys: 'Ctrl + M', description: 'Mode Selector', icon: '🎯' },
            { keys: 'Ctrl + K', description: 'Keyboard Shortcuts', icon: '⌨️' },
            { keys: 'Ctrl + ,', description: 'Settings', icon: '⚙️' },
            { keys: 'Esc', description: 'Close Modal', icon: '❌' },
            { keys: 'Space', description: 'Pause/Resume', icon: '⏯️' },
            { keys: 'R', description: 'Reset Position', icon: '🔄' },
        ],
    },
];

interface KeyboardShortcutsGuideProps {
    isOpen: boolean;
    onClose: () => void;
}

export const KeyboardShortcutsGuide: React.FC<KeyboardShortcutsGuideProps> = ({
    isOpen,
    onClose,
}) => {
    return (
        <StandardModal
            isOpen={isOpen}
            onClose={onClose}
            title="KEYBOARD SHORTCUTS"
            size="lg"
        >
            <div className="space-y-6">
                {/* Header Info */}
                <div className="bg-gradient-to-r from-display-cyan/20 to-display-green/20 border-l-4 border-display-cyan rounded p-4">
                    <div className="flex items-start gap-3">
                        <Keyboard className="w-6 h-6 text-display-cyan flex-shrink-0 mt-1" />
                        <div>
                            <div className="text-display-cyan font-mono font-bold text-sm mb-1">
                                PROFESSIONAL KEYBOARD CONTROLS
                            </div>
                            <div className="text-gray-300 text-xs font-mono">
                                Master these shortcuts to operate the A320neo FMS Trainer like a professional pilot.
                                All shortcuts are designed to match real cockpit workflows.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Shortcuts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SHORTCUTS.map((category) => (
                        <div key={category.category} className="space-y-3">
                            <h3 className="text-display-cyan font-mono font-bold text-sm border-b border-cockpit-bezel pb-2">
                                {category.category}
                            </h3>
                            <div className="space-y-2">
                                {category.shortcuts.map((shortcut, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between bg-cockpit-bezel rounded p-2 hover:bg-cockpit-panel transition-colors"
                                    >
                                        <div className="flex items-center gap-2">
                                            {shortcut.icon && (
                                                <span className="text-lg">{shortcut.icon}</span>
                                            )}
                                            <span className="text-gray-300 text-xs font-mono">
                                                {shortcut.description}
                                            </span>
                                        </div>
                                        <kbd className="px-2 py-1 bg-cockpit-panel border border-cockpit-bezel rounded text-display-cyan font-mono text-xs font-bold">
                                            {shortcut.keys}
                                        </kbd>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Tip */}
                <div className="bg-cockpit-bezel rounded p-3 border-l-2 border-display-amber">
                    <div className="text-display-amber text-xs font-mono font-bold mb-1">
                        💡 PRO TIP
                    </div>
                    <div className="text-gray-400 text-xs font-mono">
                        Press <kbd className="px-1 py-0.5 bg-cockpit-panel border border-cockpit-bezel rounded text-display-cyan font-bold">Ctrl + K</kbd> anytime to open this guide.
                        Practice these shortcuts to improve your efficiency and simulate real pilot workflows.
                    </div>
                </div>

                {/* Print Button */}
                <div className="flex justify-end">
                    <StandardButton
                        variant="secondary"
                        size="sm"
                        onClick={() => window.print()}
                    >
                        <Command className="w-4 h-4" />
                        Print Reference Card
                    </StandardButton>
                </div>
            </div>
        </StandardModal>
    );
};

// Global keyboard shortcut listener hook
export const useKeyboardShortcuts = () => {
    const navigate = useNavigate();

    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Don't trigger if user is typing in an input
            if (
                e.target instanceof HTMLInputElement ||
                e.target instanceof HTMLTextAreaElement
            ) {
                return;
            }

            // Function keys for mode switching
            if (!e.ctrlKey && !e.shiftKey && !e.altKey) {
                switch (e.key) {
                    case 'F1':
                        e.preventDefault();
                        navigate('/fms-trainer');
                        break;
                    case 'F2':
                        e.preventDefault();
                        navigate('/fms-trainer/mcdu-focus');
                        break;
                    case 'F3':
                        e.preventDefault();
                        navigate('/fms-trainer/instruments');
                        break;
                    case 'F4':
                        e.preventDefault();
                        navigate('/fms-trainer/pedestal');
                        break;
                    case 'F5':
                        e.preventDefault();
                        navigate('/fms-trainer/overhead');
                        break;
                    case 'F6':
                        e.preventDefault();
                        navigate('/fms-trainer/split');
                        break;
                    case 'F7':
                        e.preventDefault();
                        navigate('/fms-trainer/custom');
                        break;
                }
            }

            // Ctrl shortcuts
            if (e.ctrlKey && !e.shiftKey && !e.altKey) {
                switch (e.key.toLowerCase()) {
                    case 's':
                        e.preventDefault();
                        // Trigger save flight
                        console.log('Save flight triggered');
                        break;
                    case 'o':
                        e.preventDefault();
                        // Trigger load flight
                        console.log('Load flight triggered');
                        break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [navigate]);
};
