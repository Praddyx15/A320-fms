import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface SignsSectionProps {
    state: {
        noSmoking: number; // 0=AUTO, 1=ON
        seatBelts: number; // 0=AUTO, 1=ON
        emerExitLt: number; // 0=ARM, 1=ON, 2=OFF
    };
    onNoSmokingChange: (position: number) => void;
    onSeatBeltsChange: (position: number) => void;
    onEmerExitChange: (position: number) => void;
}

const SignsSection: React.FC<SignsSectionProps> = ({
    state,
    onNoSmokingChange,
    onSeatBeltsChange,
    onEmerExitChange
}) => {
    const twoPositionLabels = ['AUTO', 'ON'];
    const threePositionLabels = ['ARM', 'ON', 'OFF'];

    return (
        <OverheadSection title="SIGNS" width="narrow">
            <div className="flex flex-col gap-3 items-center">
                {/* No Smoking */}
                <div className="flex flex-col items-center">
                    <div className="text-[9px] font-mono text-gray-300 mb-1">NO SMOKING</div>
                    <div className="flex gap-1">
                        {twoPositionLabels.map((label, idx) => (
                            <button
                                key={label}
                                onClick={() => onNoSmokingChange(idx)}
                                className={`
                  px-2 py-1 text-[8px] font-mono rounded transition-all
                  ${state.noSmoking === idx
                                        ? 'bg-green-500 text-black font-bold'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
                `}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Seat Belts */}
                <div className="flex flex-col items-center">
                    <div className="text-[9px] font-mono text-gray-300 mb-1">SEAT BELTS</div>
                    <div className="flex gap-1">
                        {twoPositionLabels.map((label, idx) => (
                            <button
                                key={label}
                                onClick={() => onSeatBeltsChange(idx)}
                                className={`
                  px-2 py-1 text-[8px] font-mono rounded transition-all
                  ${state.seatBelts === idx
                                        ? 'bg-green-500 text-black font-bold'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
                `}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Emergency Exit Lights */}
                <div className="flex flex-col items-center">
                    <div className="text-[9px] font-mono text-gray-300 mb-1">EMER EXIT LT</div>
                    <div className="flex gap-1">
                        {threePositionLabels.map((label, idx) => (
                            <button
                                key={label}
                                onClick={() => onEmerExitChange(idx)}
                                className={`
                  px-1.5 py-1 text-[7px] font-mono rounded transition-all
                  ${state.emerExitLt === idx
                                        ? 'bg-green-500 text-black font-bold'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
                `}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </OverheadSection>
    );
};

export default SignsSection;
