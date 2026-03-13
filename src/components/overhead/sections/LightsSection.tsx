import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface LightsSectionProps {
    state: {
        strobe: number; // 0=AUTO, 1=ON, 2=OFF
        navLogo: boolean;
        rwyTurnOff: boolean;
        landL: boolean;
        landR: boolean;
        nose: boolean;
    };
    onStrobeChange: (position: number) => void;
    onToggle: (key: string) => void;
}

const LightsSection: React.FC<LightsSectionProps> = ({ state, onStrobeChange, onToggle }) => {
    const strobeLabels = ['AUTO', 'ON', 'OFF'];

    return (
        <OverheadSection title="LIGHTS" width="medium">
            <div className="grid grid-cols-2 gap-2">
                {/* Strobe - 3-position switch */}
                <div className="col-span-2 flex flex-col items-center">
                    <div className="text-[9px] font-mono text-gray-300 mb-1">STROBE</div>
                    <div className="flex gap-1">
                        {strobeLabels.map((label, idx) => (
                            <button
                                key={label}
                                onClick={() => onStrobeChange(idx)}
                                className={`
                  px-2 py-1 text-[8px] font-mono rounded transition-all
                  ${state.strobe === idx
                                        ? 'bg-green-500 text-black font-bold'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
                `}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <OverheadPushButton
                    label="NAV & LOGO"
                    state={state.navLogo ? 'ON' : 'OFF'}
                    onPress={() => onToggle('navLogo')}
                />
                <OverheadPushButton
                    label="RWY TURN OFF"
                    state={state.rwyTurnOff ? 'ON' : 'OFF'}
                    onPress={() => onToggle('rwyTurnOff')}
                />

                <OverheadPushButton
                    label="LAND L"
                    state={state.landL ? 'ON' : 'OFF'}
                    onPress={() => onToggle('landL')}
                />
                <OverheadPushButton
                    label="LAND R"
                    state={state.landR ? 'ON' : 'OFF'}
                    onPress={() => onToggle('landR')}
                />

                <div className="col-span-2 flex justify-center">
                    <OverheadPushButton
                        label="NOSE"
                        state={state.nose ? 'ON' : 'OFF'}
                        onPress={() => onToggle('nose')}
                    />
                </div>
            </div>
        </OverheadSection>
    );
};

export default LightsSection;
