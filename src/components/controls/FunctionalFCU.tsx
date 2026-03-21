import React, { useState } from 'react';
import { useFMSStore } from '@/state/store';
import { soundSystem } from '@/lib/soundSystem';
import { cn } from '@/lib/utils';

export const FunctionalFCU: React.FC = () => {
    const { controlsState, setControlsState } = useFMSStore();
    const [altIncrement, setAltIncrement] = useState<100 | 1000>(100);

    // SPD/MACH Knob
    const handleSpeedChange = (delta: number) => {
        soundSystem.play('button-click');
        const newSpeed = Math.max(100, Math.min(400, controlsState.selectedSpeed + delta));
        setControlsState({ selectedSpeed: newSpeed });
    };

    const toggleSpeedMode = () => {
        soundSystem.play('button-press');
        const newMode = controlsState.speedMode === 'MANAGED' ? 'SELECTED' : 'MANAGED';
        setControlsState({ speedMode: newMode });
    };

    // HDG/TRK Knob
    const handleHeadingChange = (delta: number) => {
        soundSystem.play('button-click');
        let newHeading = controlsState.selectedHeading + delta;
        if (newHeading < 0) newHeading += 360;
        if (newHeading >= 360) newHeading -= 360;
        setControlsState({
            selectedHeading: newHeading,
            lateralMode: 'HDG',
            headingMode: 'SELECTED'
        });
    };

    const toggleHeadingMode = () => {
        soundSystem.play('button-press');
        if (controlsState.headingMode === 'MANAGED') {
            setControlsState({
                headingMode: 'SELECTED',
                lateralMode: 'HDG'
            });
        } else {
            setControlsState({
                headingMode: 'MANAGED',
                lateralMode: 'NAV'
            });
        }
    };

    // ALT Knob
    const handleAltitudeChange = (delta: number) => {
        soundSystem.play('button-click');
        const increment = altIncrement;
        const newAlt = Math.max(0, Math.min(45000, controlsState.selectedAltitude + (delta * increment)));
        setControlsState({
            selectedAltitude: Math.round(newAlt / increment) * increment,
            altitudeMode: 'SELECTED'
        });
    };

    const toggleAltIncrement = () => {
        soundSystem.play('button-press');
        setAltIncrement(altIncrement === 100 ? 1000 : 100);
    };

    // V/S Knob
    const handleVSChange = (delta: number) => {
        soundSystem.play('button-click');
        const newVS = Math.max(-6000, Math.min(6000, controlsState.selectedVS + (delta * 100)));
        setControlsState({
            selectedVS: newVS,
            verticalMode: 'VS'
        });
    };

    // Autopilot Buttons
    const toggleAP1 = () => {
        soundSystem.play('button-press');
        if (!controlsState.ap1Active && controlsState.fdActive) {
            setControlsState({ ap1Active: true });
            soundSystem.play('success');
        } else {
            setControlsState({ ap1Active: false });
            soundSystem.play('warning');
        }
    };

    const toggleAP2 = () => {
        soundSystem.play('button-press');
        if (!controlsState.ap2Active && controlsState.ap1Active) {
            setControlsState({ ap2Active: true });
            soundSystem.play('success');
        } else {
            setControlsState({ ap2Active: false });
        }
    };

    const toggleFD = () => {
        soundSystem.play('button-press');
        const newFD = !controlsState.fdActive;
        setControlsState({
            fdActive: newFD,
            ap1Active: newFD ? controlsState.ap1Active : false,
            ap2Active: newFD ? controlsState.ap2Active : false
        });
    };

    const toggleATHR = () => {
        soundSystem.play('button-press');
        setControlsState({ athrActive: !controlsState.athrActive });
    };

    const toggleLOC = () => {
        soundSystem.play('button-press');
        if (controlsState.lateralArmed === 'LOC') {
            setControlsState({ lateralArmed: 'OFF' });
        } else {
            setControlsState({
                lateralArmed: 'LOC',
                locActive: true
            });
            soundSystem.play('success');
        }
    };

    const toggleAPP = () => {
        soundSystem.play('button-press');
        if (controlsState.lateralArmed === 'APP') {
            setControlsState({
                lateralArmed: 'OFF',
                verticalArmed: 'OFF',
                apprArmed: false
            });
        } else {
            setControlsState({
                lateralArmed: 'APP',
                verticalArmed: 'GS',
                apprArmed: true
            });
            soundSystem.play('success');
        }
    };

    // Display Component
    const FCUDisplay = ({ value, isManaged, unit = '', size = 'md' }: {
        value: string | number;
        isManaged: boolean;
        unit?: string;
        size?: 'sm' | 'md' | 'lg';
    }) => {
        const sizeClasses = {
            sm: 'text-lg',
            md: 'text-2xl',
            lg: 'text-3xl'
        };

        return (
            <div className={cn(
                'font-mono font-bold tabular-nums',
                isManaged ? 'text-display-cyan' : 'text-display-amber',
                sizeClasses[size]
            )}>
                {isManaged ? '---' : value}{unit}
            </div>
        );
    };

    // Knob Component
    const Knob = ({ value, onChange, label, size = 40 }: {
        value: number;
        onChange: (delta: number) => void;
        label: string;
        size?: number;
    }) => {
        return (
            <div className="flex flex-col items-center gap-2">
                <div className="text-xs text-gray-400 font-mono">{label}</div>
                <div className="relative">
                    <div
                        className="rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border-4 border-gray-600 shadow-lg cursor-pointer hover:border-display-cyan transition-colors"
                        style={{ width: size, height: size }}
                    >
                        <div className="absolute inset-2 rounded-full border-2 border-gray-500 opacity-50" />
                        <div
                            className="absolute top-1 left-1/2 w-1 h-3 bg-display-cyan rounded"
                            style={{ transform: 'translateX(-50%)' }}
                        />
                    </div>
                    <div className="flex gap-1 mt-2">
                        <button
                            onClick={() => onChange(-1)}
                            className="w-6 h-6 bg-cockpit-bezel hover:bg-cockpit-panel rounded text-display-cyan text-xs font-bold"
                        >
                            -
                        </button>
                        <button
                            onClick={() => onChange(1)}
                            className="w-6 h-6 bg-cockpit-bezel hover:bg-cockpit-panel rounded text-display-cyan text-xs font-bold"
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // Button Component
    const FCUButton = ({ label, active, armed, onClick }: {
        label: string;
        active: boolean;
        armed?: boolean;
        onClick: () => void;
    }) => {
        return (
            <button
                onClick={onClick}
                className={cn(
                    'px-4 py-2 rounded font-mono font-bold text-sm transition-all',
                    active && 'bg-display-green text-black shadow-lg shadow-green-500/50',
                    armed && !active && 'bg-display-amber text-black shadow-lg shadow-amber-500/50',
                    !active && !armed && 'bg-cockpit-bezel text-gray-400 hover:bg-cockpit-panel'
                )}
            >
                {label}
            </button>
        );
    };

    return (
        <div className="bg-cockpit-panel border-2 border-cockpit-bezel rounded-lg p-6">
            {/* Title */}
            <div className="text-center text-display-cyan font-mono font-bold text-sm mb-4">
                FLIGHT CONTROL UNIT
            </div>

            <div className="grid grid-cols-5 gap-6">
                {/* SPD/MACH Section */}
                <div className="flex flex-col items-center gap-3">
                    <button
                        onClick={toggleSpeedMode}
                        className="text-xs font-mono text-gray-500 hover:text-display-cyan"
                    >
                        {controlsState.speedMode === 'MANAGED' ? 'MANAGED' : 'SELECTED'}
                    </button>
                    <FCUDisplay
                        value={controlsState.selectedSpeed}
                        isManaged={controlsState.speedMode === 'MANAGED'}
                    />
                    <Knob
                        value={controlsState.selectedSpeed}
                        onChange={handleSpeedChange}
                        label="SPD"
                    />
                </div>

                {/* HDG/TRK Section */}
                <div className="flex flex-col items-center gap-3">
                    <button
                        onClick={toggleHeadingMode}
                        className="text-xs font-mono text-gray-500 hover:text-display-cyan"
                    >
                        {controlsState.headingMode === 'MANAGED' ? 'MANAGED' : 'SELECTED'}
                    </button>
                    <FCUDisplay
                        value={String(controlsState.selectedHeading).padStart(3, '0')}
                        isManaged={controlsState.headingMode === 'MANAGED'}
                        unit="°"
                    />
                    <Knob
                        value={controlsState.selectedHeading}
                        onChange={handleHeadingChange}
                        label="HDG"
                    />
                </div>

                {/* ALT Section */}
                <div className="flex flex-col items-center gap-3">
                    <button
                        onClick={toggleAltIncrement}
                        className="text-xs font-mono text-gray-500 hover:text-display-cyan"
                    >
                        {altIncrement === 100 ? '100 FT' : '1000 FT'}
                    </button>
                    <FCUDisplay
                        value={controlsState.selectedAltitude}
                        isManaged={controlsState.altitudeMode === 'MANAGED'}
                    />
                    <Knob
                        value={controlsState.selectedAltitude}
                        onChange={handleAltitudeChange}
                        label="ALT"
                    />
                </div>

                {/* V/S Section */}
                <div className="flex flex-col items-center gap-3">
                    <div className="text-xs font-mono text-gray-500">V/S</div>
                    <FCUDisplay
                        value={controlsState.selectedVS >= 0 ? `+${controlsState.selectedVS}` : controlsState.selectedVS}
                        isManaged={controlsState.verticalMode !== 'VS'}
                        size="md"
                    />
                    <Knob
                        value={controlsState.selectedVS}
                        onChange={handleVSChange}
                        label="V/S"
                    />
                </div>

                {/* Buttons Section */}
                <div className="flex flex-col gap-2">
                    <FCUButton
                        label="FD"
                        active={controlsState.fdActive}
                        onClick={toggleFD}
                    />
                    <FCUButton
                        label="AP1"
                        active={controlsState.ap1Active}
                        onClick={toggleAP1}
                    />
                    <FCUButton
                        label="AP2"
                        active={controlsState.ap2Active}
                        onClick={toggleAP2}
                    />
                    <FCUButton
                        label="A/THR"
                        active={controlsState.athrActive}
                        onClick={toggleATHR}
                    />
                </div>
            </div>

            {/* Bottom Row Buttons */}
            <div className="flex justify-center gap-4 mt-6">
                <FCUButton
                    label="LOC"
                    active={controlsState.locActive}
                    armed={controlsState.lateralArmed === 'LOC'}
                    onClick={toggleLOC}
                />
                <FCUButton
                    label="APP"
                    active={false}
                    armed={controlsState.apprArmed}
                    onClick={toggleAPP}
                />
            </div>

            {/* Status Display */}
            <div className="mt-4 pt-4 border-t border-cockpit-bezel">
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    <div>
                        <span className="text-gray-500">LAT: </span>
                        <span className="text-display-green">{controlsState.lateralMode}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">VERT: </span>
                        <span className="text-display-green">{controlsState.verticalMode}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">A/THR: </span>
                        <span className="text-display-green">{controlsState.autoThrustMode}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
