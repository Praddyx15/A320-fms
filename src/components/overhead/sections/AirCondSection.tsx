import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface AirCondSectionProps {
    state: {
        pack1: boolean;
        pack2: boolean;
        apuBleed: boolean;
        eng1Bleed: boolean;
        eng2Bleed: boolean;
        xBleed: boolean;
    };
    faults: {
        pack1Fault: boolean;
        pack2Fault: boolean;
        apuBleedFault: boolean;
        eng1BleedFault: boolean;
        eng2BleedFault: boolean;
    };
    onToggle: (key: string) => void;
}

const AirCondSection: React.FC<AirCondSectionProps> = ({ state, faults, onToggle }) => {
    return (
        <OverheadSection title="AIR COND" width="medium">
            <div className="grid grid-cols-2 gap-2">
                <OverheadPushButton
                    label="PACK 1"
                    state={state.pack1 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.pack1Fault }}
                    onPress={() => onToggle('pack1')}
                />
                <OverheadPushButton
                    label="PACK 2"
                    state={state.pack2 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.pack2Fault }}
                    onPress={() => onToggle('pack2')}
                />

                <OverheadPushButton
                    label="APU BLEED"
                    state={state.apuBleed ? 'ON' : 'OFF'}
                    lights={{ fault: faults.apuBleedFault }}
                    onPress={() => onToggle('apuBleed')}
                />
                <OverheadPushButton
                    label="X BLEED"
                    state={state.xBleed ? 'ON' : 'OFF'}
                    onPress={() => onToggle('xBleed')}
                />

                <OverheadPushButton
                    label="ENG 1 BLEED"
                    state={state.eng1Bleed ? 'ON' : 'OFF'}
                    lights={{ fault: faults.eng1BleedFault }}
                    onPress={() => onToggle('eng1Bleed')}
                />
                <OverheadPushButton
                    label="ENG 2 BLEED"
                    state={state.eng2Bleed ? 'ON' : 'OFF'}
                    lights={{ fault: faults.eng2BleedFault }}
                    onPress={() => onToggle('eng2Bleed')}
                />
            </div>
        </OverheadSection>
    );
};

export default AirCondSection;
