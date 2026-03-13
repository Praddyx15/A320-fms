import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface ElectricalSectionProps {
    state: {
        bat1: boolean;
        bat2: boolean;
        gen1: boolean;
        gen2: boolean;
        apuGen: boolean;
        busTie: boolean;
        extPwr: boolean;
        galley: boolean;
        commercial: boolean;
    };
    faults: {
        bat1Fault: boolean;
        bat2Fault: boolean;
        gen1Fault: boolean;
        gen2Fault: boolean;
        apuGenFault: boolean;
        busTieFault: boolean;
    };
    avail: {
        apuGenAvail: boolean;
        extPwrAvail: boolean;
    };
    onToggle: (key: string) => void;
}

const ElectricalSection: React.FC<ElectricalSectionProps> = ({ state, faults, avail, onToggle }) => {
    return (
        <OverheadSection title="ELECTRICAL" width="wide">
            <div className="grid grid-cols-3 gap-2">
                <OverheadPushButton
                    label="BAT 1"
                    state={state.bat1 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.bat1Fault }}
                    onPress={() => onToggle('bat1')}
                />
                <OverheadPushButton
                    label="BAT 2"
                    state={state.bat2 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.bat2Fault }}
                    onPress={() => onToggle('bat2')}
                />
                <OverheadPushButton
                    label="GEN 1"
                    state={state.gen1 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.gen1Fault }}
                    onPress={() => onToggle('gen1')}
                />

                <OverheadPushButton
                    label="GEN 2"
                    state={state.gen2 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.gen2Fault }}
                    onPress={() => onToggle('gen2')}
                />
                <OverheadPushButton
                    label="APU GEN"
                    state={state.apuGen ? 'ON' : 'OFF'}
                    lights={{ fault: faults.apuGenFault, avail: avail.apuGenAvail }}
                    onPress={() => onToggle('apuGen')}
                />
                <OverheadPushButton
                    label="BUS TIE"
                    state={state.busTie ? 'ON' : 'OFF'}
                    lights={{ fault: faults.busTieFault }}
                    onPress={() => onToggle('busTie')}
                />

                <OverheadPushButton
                    label="EXT PWR"
                    state={state.extPwr ? 'ON' : 'OFF'}
                    lights={{ avail: avail.extPwrAvail }}
                    onPress={() => onToggle('extPwr')}
                />
                <OverheadPushButton
                    label="GALLEY"
                    state={state.galley ? 'ON' : 'OFF'}
                    onPress={() => onToggle('galley')}
                />
                <OverheadPushButton
                    label="COMMERCIAL"
                    state={state.commercial ? 'ON' : 'OFF'}
                    onPress={() => onToggle('commercial')}
                />
            </div>
        </OverheadSection>
    );
};

export default ElectricalSection;
