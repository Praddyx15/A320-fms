/**
 * AltitudeProtectionBars - Aviation-accurate altitude protection visualization
 * 
 * Based on FlyByWire aircraft-master AltitudeIndicator.tsx (1,060 lines)
 * Implements A320 altitude protection indicators:
 * 
 * - Landing Elevation Indicator (ground reference during approach)
 * - Radio Altitude Indicator (red line below 570ft)
 * - MDA/DH Indicator (amber bar at minimum descent altitude)
 * - Selected Altitude Bug (cyan/magenta/white color coding)
 * 
 * @module components/displays/pfd
 */

import React, { useMemo } from 'react';
import { useFMSStore } from '@/state/store';

interface AltitudeProtectionBarsProps {
    altTapeX: number;
    altTapeY: number;
    altTapeHeight: number;
    minAlt: number;
    maxAlt: number;
}

// Constants from FlyByWire AltitudeIndicator.tsx
const ValueSpacing = 100;
const DistanceSpacing = 7.5;
const DisplayRange = 570;

/**
 * Calculate Y position on altitude tape for a given altitude
 */
const getAltTapeOffset = (altitude: number, currentAlt: number): number => {
    return ((currentAlt - altitude) * DistanceSpacing) / ValueSpacing;
};

/**
 * LandingElevationIndicator - Ground elevation bar during approach/landing
 * Based on FlyByWire LandingElevationIndicator (lines 39-98)
 */
const LandingElevationIndicator: React.FC<{
    altTapeX: number;
    altTapeY: number;
    altTapeHeight: number;
    currentAlt: number;
    landingElevation: number;
    flightPhase: string;
}> = ({ altTapeX, altTapeY, altTapeHeight, currentAlt, landingElevation, flightPhase }) => {
    // Only show during approach/landing phases
    if (flightPhase !== 'approach' && flightPhase !== 'landing') {
        return null;
    }

    const delta = currentAlt - landingElevation;

    // Only show when within display range
    if (delta > DisplayRange) {
        return null;
    }

    const centerY = altTapeY + altTapeHeight / 2;
    const offset = getAltTapeOffset(landingElevation, currentAlt);
    const groundY = centerY - offset;

    // Ground bar extends from landing elevation to bottom of tape
    const barHeight = altTapeY + altTapeHeight - groundY;

    return (
        <rect
            x={altTapeX + 50}
            y={groundY}
            width={8}
            height={Math.max(0, barHeight)}
            fill="#8B4513"
            opacity={0.8}
            className="landing-elevation-indicator"
        />
    );
};

/**
 * RadioAltIndicator - Red ground reference line
 * Based on FlyByWire RadioAltIndicator (lines 100-139)
 */
const RadioAltIndicator: React.FC<{
    altTapeX: number;
    altTapeY: number;
    altTapeHeight: number;
    currentAlt: number;
    radioAlt: number;
}> = ({ altTapeX, altTapeY, altTapeHeight, currentAlt, radioAlt }) => {
    // Hide above 570ft AGL
    if (radioAlt > DisplayRange || radioAlt < 0) {
        return null;
    }

    const centerY = altTapeY + altTapeHeight / 2;
    const groundAlt = currentAlt - radioAlt;
    const offset = getAltTapeOffset(groundAlt, currentAlt);
    const groundY = centerY - offset;

    // Red line at ground level
    return (
        <g className="radio-alt-indicator">
            <line
                x1={altTapeX + 50}
                y1={groundY}
                x2={altTapeX + 60}
                y2={groundY}
                stroke="#ff0000"
                strokeWidth="3"
            />
            {/* Ground hash pattern below line */}
            <rect
                x={altTapeX + 52}
                y={groundY}
                width={6}
                height={altTapeY + altTapeHeight - groundY}
                fill="url(#groundPattern)"
                opacity={0.6}
            />
        </g>
    );
};

/**
 * MDAIndicator - Minimum Descent Altitude/Decision Height bar
 * Based on FlyByWire MinimumDescentAltitudeIndicator (lines 141-238)
 */
const MDAIndicator: React.FC<{
    altTapeX: number;
    altTapeY: number;
    altTapeHeight: number;
    currentAlt: number;
    mda: number;
    radioAlt: number;
    flightPhase: string;
}> = ({ altTapeX, altTapeY, altTapeHeight, currentAlt, mda, radioAlt, flightPhase }) => {
    // Only show during approach/landing
    if (flightPhase !== 'approach' && flightPhase !== 'landing') {
        return null;
    }

    // MDA must be valid (> 0)
    if (mda <= 0) {
        return null;
    }

    const altDelta = mda - currentAlt;

    // Only show when within display range
    if (Math.abs(altDelta) > DisplayRange) {
        return null;
    }

    const centerY = altTapeY + altTapeHeight / 2;
    const offset = getAltTapeOffset(mda, currentAlt);
    const mdaY = centerY - offset;

    return (
        <g className="mda-indicator">
            {/* Amber horizontal bar */}
            <rect
                x={altTapeX + 48}
                y={mdaY - 2}
                width={12}
                height={4}
                fill="#ffbf00"
            />
            {/* MDA label */}
            <text
                x={altTapeX + 45}
                y={mdaY + 4}
                fill="#ffbf00"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="end"
            >
                MDA
            </text>
        </g>
    );
};

/**
 * SelectedAltBug - Target altitude indicator with color coding
 * Based on FlyByWire SelectedAltIndicator (lines 486-699)
 * Colors: Cyan = managed/constraint | Magenta = selected | White = ignored
 */
const SelectedAltBug: React.FC<{
    altTapeX: number;
    altTapeY: number;
    altTapeHeight: number;
    currentAlt: number;
    selectedAlt: number;
    altitudeMode: 'MANAGED' | 'SELECTED';
    minAlt: number;
    maxAlt: number;
}> = ({ altTapeX, altTapeY, altTapeHeight, currentAlt, selectedAlt, altitudeMode, minAlt, maxAlt }) => {
    const centerY = altTapeY + altTapeHeight / 2;
    const offset = getAltTapeOffset(selectedAlt, currentAlt);
    const selectedY = centerY - offset;

    // Determine color based on mode
    const color = altitudeMode === 'MANAGED' ? '#00ffff' : '#ff00ff';

    // Check if within visible range
    const altDelta = currentAlt - selectedAlt;

    // If target is above display range, show above tape
    if (altDelta < -DisplayRange) {
        return (
            <g className="selected-alt-above">
                <text
                    x={altTapeX + 55}
                    y={altTapeY + 15}
                    fill={color}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                >
                    {Math.round(selectedAlt / 100).toString().padStart(3, '0')}
                </text>
                <polygon
                    points={`${altTapeX + 55},${altTapeY + 20} ${altTapeX + 50},${altTapeY + 28} ${altTapeX + 60},${altTapeY + 28}`}
                    fill={color}
                />
            </g>
        );
    }

    // If target is below display range, show below tape
    if (altDelta > DisplayRange) {
        return (
            <g className="selected-alt-below">
                <text
                    x={altTapeX + 55}
                    y={altTapeY + altTapeHeight - 8}
                    fill={color}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                >
                    {Math.round(selectedAlt / 100).toString().padStart(3, '0')}
                </text>
                <polygon
                    points={`${altTapeX + 55},${altTapeY + altTapeHeight - 15} ${altTapeX + 50},${altTapeY + altTapeHeight - 23} ${altTapeX + 60},${altTapeY + altTapeHeight - 23}`}
                    fill={color}
                />
            </g>
        );
    }

    // Show on tape with target symbol
    return (
        <g className="selected-alt-bug">
            {/* Target symbol - A320 style box with notches */}
            <path
                d={`M ${altTapeX + 48} ${selectedY - 8} 
            h 12 v 6 l -3 2 l 3 0 v 0 l -3 2 l 3 0 v 6 h -12 
            v -6 l 3 -2 l -3 0 v 0 l 3 -2 l -3 0 z`}
                fill="none"
                stroke={color}
                strokeWidth="2"
            />
        </g>
    );
};

/**
 * RadioAltReadout - Large digital readout below 2500ft
 * Based on FlyByWire RadioAltAndDH (lines 426-584)
 */
const RadioAltReadout: React.FC<{
    radioAlt: number;
    dh: number;
    flightPhase: string;
}> = ({ radioAlt, dh, flightPhase }) => {
    // Hide above 2500ft
    if (radioAlt > 2500 || radioAlt < 0) {
        return null;
    }

    // Format based on altitude
    let text: string;
    if (radioAlt < 5) {
        text = Math.round(radioAlt).toString();
    } else if (radioAlt <= 50) {
        text = (Math.round(radioAlt / 5) * 5).toString();
    } else {
        text = (Math.round(radioAlt / 10) * 10).toString();
    }

    // Color: Green above 400ft, Amber below 400ft, special at DH
    let color = '#22c55e';
    let fontSize = '16px';

    if (radioAlt < 400) {
        color = '#ffbf00';
        fontSize = '20px';
    }

    if (radioAlt <= dh && dh > 0) {
        color = '#ffbf00';
    }

    return (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
            <div
                style={{ color, fontSize, fontFamily: 'B612 Mono, monospace', fontWeight: 'bold' }}
            >
                {text}
            </div>
            {radioAlt <= dh && dh > 0 && (
                <div className="text-amber-500 text-sm font-bold animate-pulse">DH</div>
            )}
        </div>
    );
};

/**
 * AltitudeProtectionBars - Main component
 */
export const AltitudeProtectionBars: React.FC<AltitudeProtectionBarsProps> = ({
    altTapeX,
    altTapeY,
    altTapeHeight,
    minAlt,
    maxAlt
}) => {
    const { controlsState, flightPhase } = useFMSStore();

    const currentAlt = controlsState.altitude;
    const selectedAlt = controlsState.selectedAltitude;
    const altitudeMode = controlsState.altitudeMode;

    // Simulated values - in real implementation these would come from FMGC
    const radioAlt = currentAlt < 3000 ? currentAlt : -1; // Simulate RA below 3000ft
    const landingElevation = 0; // Would come from destination airport
    const mda = 200; // Would come from MCDU PERF APPR page
    const dh = 200; // Decision height

    return (
        <g className="altitude-protection-bars">
            {/* SVG patterns for ground texture */}
            <defs>
                <pattern
                    id="groundPattern"
                    patternUnits="userSpaceOnUse"
                    width="4"
                    height="4"
                    patternTransform="rotate(45)"
                >
                    <rect width="2" height="4" fill="#8B4513" />
                    <rect x="2" width="2" height="4" fill="#654321" />
                </pattern>
            </defs>

            {/* Landing elevation (ground bar) */}
            <LandingElevationIndicator
                altTapeX={altTapeX}
                altTapeY={altTapeY}
                altTapeHeight={altTapeHeight}
                currentAlt={currentAlt}
                landingElevation={landingElevation}
                flightPhase={flightPhase}
            />

            {/* Radio altitude ground reference */}
            <RadioAltIndicator
                altTapeX={altTapeX}
                altTapeY={altTapeY}
                altTapeHeight={altTapeHeight}
                currentAlt={currentAlt}
                radioAlt={radioAlt}
            />

            {/* MDA/DH indicator */}
            <MDAIndicator
                altTapeX={altTapeX}
                altTapeY={altTapeY}
                altTapeHeight={altTapeHeight}
                currentAlt={currentAlt}
                mda={mda}
                radioAlt={radioAlt}
                flightPhase={flightPhase}
            />

            {/* Selected altitude bug */}
            <SelectedAltBug
                altTapeX={altTapeX}
                altTapeY={altTapeY}
                altTapeHeight={altTapeHeight}
                currentAlt={currentAlt}
                selectedAlt={selectedAlt}
                altitudeMode={altitudeMode}
                minAlt={minAlt}
                maxAlt={maxAlt}
            />
        </g>
    );
};

export default AltitudeProtectionBars;
