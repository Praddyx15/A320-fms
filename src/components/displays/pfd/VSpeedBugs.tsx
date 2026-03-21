import React from 'react';
import { useFMSStore } from '@/state/store';

interface VSpeedBugsProps {
    speedTapeX: number;
    speedTapeY: number;      // Unused with new logic but kept for interface compat if needed
    speedTapeHeight: number; // Used for clipping
    minSpeed: number;        // Used for clipping
    maxSpeed: number;        // Used for clipping
    currentSpeed: number;    // NEW: Needed for relative positioning
}

export const VSpeedBugs: React.FC<VSpeedBugsProps> = ({
    speedTapeX,
    speedTapeHeight,
    currentSpeed
}) => {
    const { controlsState } = useFMSStore();

    // MATCHING PFD SCALING: 5.5 pixels per knot
    const calculateBugOffset = (speed: number): number => {
        return (currentSpeed - speed) * 5.5;
    };

    // VISIBLE WINDOW CHECK: 
    // Tape height is 500. Visible range is roughly +/- (250 / 5.5) = +/- 45 knots
    const isVisible = (offset: number) => Math.abs(offset) <= (speedTapeHeight / 2) + 20; // +20 margin

    // Standard Bugs
    const standardBugs = [
        { speed: controlsState.v1, label: '1', color: 'var(--display-cyan)', type: 'text' },
        { speed: controlsState.vr, label: 'R', color: 'var(--display-cyan)', type: 'circle' },
        { speed: controlsState.v2, label: 'V2', color: 'var(--display-cyan)', type: 'text' },
        { speed: controlsState.vapp, label: 'VAPP', color: 'var(--display-magenta)', type: 'text' }
    ];

    // Target Speed Bug
    const targetSpeed = controlsState.selectedSpeed;
    const isManaged = controlsState.speedMode === "MANAGED";
    const targetColor = isManaged ? "var(--display-magenta)" : "var(--display-cyan)"; // Magenta vs Cyan

    return (
        <g className="v-speed-bugs">
            {/* TARGET SPEED BUG (Triangle) */}
            {isVisible(calculateBugOffset(targetSpeed)) && (
                <g transform={`translate(0, ${calculateBugOffset(targetSpeed)})`}>
                    {/* Triangle pointing RIGHT towards the tape numbers */}
                    <path
                        d={`M ${speedTapeX + 60} 0 L ${speedTapeX + 75} -7 L ${speedTapeX + 75} 7 Z`}
                        fill="none"
                        stroke={targetColor}
                        strokeWidth="2"
                    />
                    {/* For Managed, maybe filled? For Selected, usually simple triangle. */}
                    {/* Let's stick to a clean unfilled triangle for now as per some displays, or filled for prominence */}
                    <path
                        d={`M ${speedTapeX + 60} 0 L ${speedTapeX + 75} -7 L ${speedTapeX + 75} 7 Z`}
                        fill={targetColor}
                        opacity="0.3"
                    />
                </g>
            )}

            {/* V-SPEED BUGS */}
            {standardBugs.map((bug, index) => {
                const offset = calculateBugOffset(bug.speed);
                if (!isVisible(offset)) return null;

                return (
                    <g key={index} transform={`translate(0, ${offset})`}>
                        {bug.type === 'text' && (
                            <>
                                <text x={speedTapeX + 55} y={5} fill={bug.color} fontSize="14" fontFamily="ECAMFontRegular" fontWeight="normal" textAnchor="end">
                                    {bug.label}
                                </text>
                                <line x1={speedTapeX + 60} y1={0} x2={speedTapeX + 70} y2={0} stroke={bug.color} strokeWidth="2" />
                            </>
                        )}
                        {/* Fallback/Generic mark */}
                        {bug.type !== 'text' && (
                            <circle cx={speedTapeX + 65} cy={0} r={4} stroke={bug.color} fill="none" strokeWidth="2" />
                        )}
                    </g>
                );
            })}
        </g>
    );
};
