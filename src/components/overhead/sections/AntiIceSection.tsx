import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface AntiIceSectionProps {
    state: {
        wingAntiIce: boolean;
        eng1AntiIce: boolean;
        eng2AntiIce: boolean;
        probeHeat: boolean;
    };
    faults: {
        wingFault: boolean;
        eng1Fault: boolean;
        eng2Fault: boolean;
    };
    onToggle: (key: string) => void;
}

const AntiIceSection: React.FC<AntiIceSectionProps> = ({ state, faults, onToggle }) => {
    return (
        <OverheadSection title="ANTI-ICE" width="narrow">
            <div className="flex flex-col gap-2 items-center">
                <OverheadPushButton
                    label="WING"
                    state={state.wingAntiIce ? 'ON' : 'OFF'}
                    lights={{ fault: faults.wingFault }}
                    onPress={() => onToggle('wingAntiIce')}
                />

                <OverheadPushButton
                    label="ENG 1"
                    state={state.eng1AntiIce ? 'ON' : 'OFF'}
                    lights={{ fault: faults.eng1Fault }}
                    onPress={() => onToggle('eng1AntiIce')}
                />

                <OverheadPushButton
                    label="ENG 2"
                    state={state.eng2AntiIce ? 'ON' : 'OFF'}
                    lights={{ fault: faults.eng2Fault }}
                    onPress={() => onToggle('eng2AntiIce')}
                />

                <OverheadPushButton
                    label="PROBE/WINDOW HEAT"
                    state={state.probeHeat ? 'ON' : 'OFF'}
                    onPress={() => onToggle('probeHeat')}
                />
            </div>
        </OverheadSection>
    );
};

export default AntiIceSection;
