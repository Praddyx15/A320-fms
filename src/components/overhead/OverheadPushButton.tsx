import React from 'react';
import AnnunciatorLight from './AnnunciatorLight';

interface OverheadPushButtonProps {
    label: string;
    state: 'ON' | 'OFF';
    lights?: {
        fault?: boolean;
        avail?: boolean;
        on?: boolean;
    };
    onPress: () => void;
    disabled?: boolean;
    className?: string;
}

/**
 * OverheadPushButton - A320neo style push-button switch
 * Features: 3D raised appearance, pressed state, annunciator lights
 */
const OverheadPushButton: React.FC<OverheadPushButtonProps> = ({
    label,
    state,
    lights = {},
    onPress,
    disabled = false,
    className = ''
}) => {
    const isPressed = state === 'ON';

    return (
        <div className={`flex flex-col items-center gap-1.5 ${className}`}>
            {/* Annunciator Lights */}
            <div className="flex gap-1 h-3">
                {lights.fault !== undefined && (
                    <AnnunciatorLight type="FAULT" active={lights.fault} size="sm" />
                )}
                {lights.avail !== undefined && (
                    <AnnunciatorLight type="AVAIL" active={lights.avail} size="sm" />
                )}
                {lights.on !== undefined && (
                    <AnnunciatorLight type="ON" active={lights.on} size="sm" />
                )}
            </div>

            {/* Label */}
            <div className="text-[9px] font-mono text-gray-300 text-center leading-tight uppercase tracking-wide min-h-[20px] flex items-center">
                {label}
            </div>

            {/* Push Button */}
            <button
                onClick={onPress}
                disabled={disabled}
                className={`
          relative w-12 h-12 rounded-sm transition-all duration-100
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:brightness-110'}
          ${isPressed
                        ? 'shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)] bg-[#3a3a3a]'
                        : 'shadow-[2px_2px_4px_rgba(0,0,0,0.4),inset_-1px_-1px_2px_rgba(0,0,0,0.3)] bg-[#4a4a4a]'
                    }
        `}
                style={{
                    background: isPressed
                        ? 'linear-gradient(145deg, #3a3a3a, #2a2a2a)'
                        : 'linear-gradient(145deg, #5a5a5a, #4a4a4a)',
                    border: '1px solid #2a2a2a'
                }}
                aria-label={`${label} ${state}`}
                aria-pressed={isPressed}
            >
                {/* Button indicator dot */}
                {isPressed && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_4px_rgba(34,197,94,0.8)]" />
                    </div>
                )}
            </button>
        </div>
    );
};

export default OverheadPushButton;
