import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadRotarySelector from '../OverheadRotarySelector';
import OverheadPushButton from '../OverheadPushButton';

interface ADIRSSectionProps {
    state: {
        ir1: number; // 0=OFF, 1=NAV, 2=ATT
        ir2: number;
        ir3: number;
        adr1: boolean;
        adr2: boolean;
        adr3: boolean;
    };
    onRotaryChange: (key: string, position: number) => void;
    onToggle: (key: string) => void;
}

const ADIRSSection: React.FC<ADIRSSectionProps> = ({ state, onRotaryChange, onToggle }) => {
    const positions = ['OFF', 'NAV', 'ATT'];

    return (
        <OverheadSection title="ADIRS" width="wide">
            <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-2 items-center">
                    <OverheadRotarySelector
                        label="IR 1"
                        positions={positions}
                        currentPosition={state.ir1}
                        onChange={(pos) => onRotaryChange('ir1', pos)}
                    />
                    <OverheadPushButton
                        label="ADR 1"
                        state={state.adr1 ? 'ON' : 'OFF'}
                        onPress={() => onToggle('adr1')}
                    />
                </div>

                <div className="flex flex-col gap-2 items-center">
                    <OverheadRotarySelector
                        label="IR 2"
                        positions={positions}
                        currentPosition={state.ir2}
                        onChange={(pos) => onRotaryChange('ir2', pos)}
                    />
                    <OverheadPushButton
                        label="ADR 2"
                        state={state.adr2 ? 'ON' : 'OFF'}
                        onPress={() => onToggle('adr2')}
                    />
                </div>

                <div className="flex flex-col gap-2 items-center">
                    <OverheadRotarySelector
                        label="IR 3"
                        positions={positions}
                        currentPosition={state.ir3}
                        onChange={(pos) => onRotaryChange('ir3', pos)}
                    />
                    <OverheadPushButton
                        label="ADR 3"
                        state={state.adr3 ? 'ON' : 'OFF'}
                        onPress={() => onToggle('adr3')}
                    />
                </div>
            </div>
        </OverheadSection>
    );
};

export default ADIRSSection;
