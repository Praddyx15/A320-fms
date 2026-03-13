import React from 'react';

interface OverheadRotarySelectorProps {
    label: string;
    positions: string[];
    currentPosition: number;
    onChange: (position: number) => void;
    disabled?: boolean;
    className?: string;
}

/**
 * OverheadRotarySelector - A320neo style rotary selector
 * Used for ADIRS (IR 1/2/3) with positions: OFF, NAV, ATT
 */
const OverheadRotarySelector: React.FC<OverheadRotarySelectorProps> = ({
    label,
    positions,
    currentPosition,
    onChange,
    disabled = false,
    className = ''
}) => {
    const handleClick = () => {
        if (disabled) return;
        const nextPosition = (currentPosition + 1) % positions.length;
        onChange(nextPosition);
    };

    const rotation = (currentPosition / positions.length) * 360;

    return (
        <div className={`flex flex-col items-center gap-2 ${className}`}>
            {/* Label */}
            <div className="text-[9px] font-mono text-gray-300 text-center leading-tight uppercase tracking-wide">
                {label}
            </div>

            {/* Rotary Selector */}
            <div className="relative">
                {/* Position Labels */}
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[8px] text-gray-400 font-mono">
                    {positions[currentPosition]}
                </div>

                {/* Selector Knob */}
                <button
                    onClick={handleClick}
                    disabled={disabled}
                    className={`
            relative w-14 h-14 rounded-full transition-all duration-200
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:brightness-110'}
            shadow-[2px_2px_6px_rgba(0,0,0,0.4),inset_-2px_-2px_4px_rgba(0,0,0,0.3)]
          `}
                    style={{
                        background: 'linear-gradient(145deg, #5a5a5a, #3a3a3a)',
                        border: '2px solid #2a2a2a',
                        transform: `rotate(${rotation}deg)`,
                    }}
                    aria-label={`${label} selector at ${positions[currentPosition]}`}
                >
                    {/* Indicator Line */}
                    <div
                        className="absolute top-2 left-1/2 w-0.5 h-4 bg-white rounded-full shadow-[0_0_4px_rgba(255,255,255,0.8)]"
                        style={{ transform: 'translateX(-50%)' }}
                    />
                </button>

                {/* Position Markers */}
                <div className="absolute inset-0 pointer-events-none">
                    {positions.map((pos, idx) => {
                        const angle = (idx / positions.length) * 360 - 90;
                        const rad = (angle * Math.PI) / 180;
                        const x = Math.cos(rad) * 32;
                        const y = Math.sin(rad) * 32;

                        return (
                            <div
                                key={pos}
                                className="absolute w-1 h-1 bg-gray-600 rounded-full"
                                style={{
                                    left: `calc(50% + ${x}px)`,
                                    top: `calc(50% + ${y}px)`,
                                    transform: 'translate(-50%, -50%)'
                                }}
                            />
                        );
                    })}
                </div>
            </div>

            {/* All Positions */}
            <div className="flex gap-1 text-[7px] text-gray-500 font-mono">
                {positions.map((pos, idx) => (
                    <span
                        key={pos}
                        className={idx === currentPosition ? 'text-green-400 font-bold' : ''}
                    >
                        {pos}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default OverheadRotarySelector;
