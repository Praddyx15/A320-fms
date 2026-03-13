import React from 'react';

interface AnnunciatorLightProps {
    type: 'FAULT' | 'AVAIL' | 'ON' | 'OFF';
    active: boolean;
    size?: 'sm' | 'md';
    className?: string;
}

/**
 * AnnunciatorLight - Indicator lights for overhead panel switches
 * A320neo standard colors: FAULT (amber), AVAIL (green), ON (white)
 */
const AnnunciatorLight: React.FC<AnnunciatorLightProps> = ({
    type,
    active,
    size = 'sm',
    className = ''
}) => {
    const getColor = () => {
        if (!active) return '#1a1a1a'; // Dark when inactive

        switch (type) {
            case 'FAULT':
                return '#ff6b00'; // Amber
            case 'AVAIL':
                return '#00ff00'; // Green
            case 'ON':
                return '#ffffff'; // White
            case 'OFF':
                return '#1a1a1a'; // Dark
            default:
                return '#1a1a1a';
        }
    };

    const sizeClasses = {
        sm: 'w-2 h-2',
        md: 'w-3 h-3'
    };

    return (
        <div
            className={`rounded-full border border-gray-800 transition-all duration-200 ${sizeClasses[size]} ${className}`}
            style={{
                backgroundColor: getColor(),
                boxShadow: active ? `0 0 8px ${getColor()}, 0 0 4px ${getColor()}` : 'inset 0 1px 2px rgba(0,0,0,0.5)',
            }}
            role="status"
            aria-label={`${type} light ${active ? 'on' : 'off'}`}
        />
    );
};

export default AnnunciatorLight;
