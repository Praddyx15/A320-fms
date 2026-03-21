import React, { useState } from 'react';
import { Volume2, VolumeX, Settings } from 'lucide-react';
import { StandardModal } from './StandardModal';
import { StandardButton } from './StandardButton';
import { useSound } from '@/lib/soundSystem';
import { cn } from '@/lib/utils';

export const SoundSettings: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { getVolume, setVolume, isEnabled, setEnabled, play } = useSound();
    const [volume, setVolumeState] = useState(getVolume());
    const [enabled, setEnabledState] = useState(isEnabled());

    const handleVolumeChange = (newVolume: number) => {
        setVolumeState(newVolume);
        setVolume(newVolume);
        play('button-click');
    };

    const handleToggleEnabled = () => {
        const newEnabled = !enabled;
        setEnabledState(newEnabled);
        setEnabled(newEnabled);
        if (newEnabled) {
            play('success');
        }
    };

    const testSound = (type: any) => {
        play(type);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="p-2 hover:bg-cockpit-bezel rounded transition-colors"
                title="Sound Settings"
            >
                {enabled ? (
                    <Volume2 className="w-5 h-5 text-display-cyan" />
                ) : (
                    <VolumeX className="w-5 h-5 text-gray-500" />
                )}
            </button>

            <StandardModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="SOUND SETTINGS"
                size="md"
            >
                <div className="space-y-6">
                    {/* Enable/Disable */}
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-display-white font-mono font-bold text-sm">
                                Sound Effects
                            </div>
                            <div className="text-gray-400 text-xs font-mono">
                                Enable cockpit sound effects
                            </div>
                        </div>
                        <button
                            onClick={handleToggleEnabled}
                            className={cn(
                                'relative w-14 h-7 rounded-full transition-colors',
                                enabled ? 'bg-display-green' : 'bg-gray-600'
                            )}
                        >
                            <div
                                className={cn(
                                    'absolute top-1 w-5 h-5 bg-white rounded-full transition-transform',
                                    enabled ? 'translate-x-8' : 'translate-x-1'
                                )}
                            />
                        </button>
                    </div>

                    {/* Volume Slider */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="text-display-white font-mono font-bold text-sm">
                                Volume
                            </div>
                            <div className="text-display-cyan font-mono text-sm">
                                {Math.round(volume * 100)}%
                            </div>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume * 100}
                            onChange={(e) => handleVolumeChange(Number(e.target.value) / 100)}
                            disabled={!enabled}
                            className="w-full h-2 bg-cockpit-bezel rounded-lg appearance-none cursor-pointer disabled:opacity-50"
                            style={{
                                background: enabled
                                    ? `linear-gradient(to right, #00ffff 0%, #00ffff ${volume * 100}%, #2a2a2a ${volume * 100}%, #2a2a2a 100%)`
                                    : '#2a2a2a',
                            }}
                        />
                    </div>

                    {/* Test Sounds */}
                    <div className="space-y-3">
                        <div className="text-display-white font-mono font-bold text-sm">
                            Test Sounds
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { type: 'button-click', label: 'Button Click' },
                                { type: 'switch-toggle', label: 'Switch Toggle' },
                                { type: 'warning', label: 'Warning' },
                                { type: 'caution', label: 'Caution' },
                                { type: 'success', label: 'Success' },
                                { type: 'error', label: 'Error' },
                            ].map((sound) => (
                                <StandardButton
                                    key={sound.type}
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => testSound(sound.type)}
                                    disabled={!enabled}
                                >
                                    {sound.label}
                                </StandardButton>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="bg-cockpit-bezel rounded p-3 border-l-2 border-display-cyan">
                        <div className="text-display-cyan text-xs font-mono font-bold mb-1">
                            AVIATION SOUND SYSTEM
                        </div>
                        <div className="text-gray-400 text-xs font-mono">
                            Realistic cockpit sound effects enhance the simulation experience.
                            Sounds include button clicks, warnings, and system notifications.
                        </div>
                    </div>
                </div>
            </StandardModal>
        </>
    );
};
