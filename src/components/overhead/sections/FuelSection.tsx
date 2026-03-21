import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface FuelSectionProps {
    state: {
        ltkPump1: boolean;
        ltkPump2: boolean;
        rtkPump1: boolean;
        rtkPump2: boolean;
        ctrPump1: boolean;
        ctrPump2: boolean;
        xFeed: boolean;
    };
    faults: {
        ltkPump1Fault: boolean;
        ltkPump2Fault: boolean;
        rtkPump1Fault: boolean;
        rtkPump2Fault: boolean;
        ctrPump1Fault: boolean;
        ctrPump2Fault: boolean;
    };
    onToggle: (key: string) => void;
}

const FuelSection: React.FC<FuelSectionProps> = ({ state, faults, onToggle }) => {
    return (
        <OverheadSection title="FUEL" width="medium">
            <div className="grid grid-cols-2 gap-2">
                <OverheadPushButton
                    label="L TK PUMP 1"
                    state={state.ltkPump1 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.ltkPump1Fault }}
                    onPress={() => onToggle('ltkPump1')}
                />
                <OverheadPushButton
                    label="L TK PUMP 2"
                    state={state.ltkPump2 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.ltkPump2Fault }}
                    onPress={() => onToggle('ltkPump2')}
                />

                <OverheadPushButton
                    label="R TK PUMP 1"
                    state={state.rtkPump1 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.rtkPump1Fault }}
                    onPress={() => onToggle('rtkPump1')}
                />
                <OverheadPushButton
                    label="R TK PUMP 2"
                    state={state.rtkPump2 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.rtkPump2Fault }}
                    onPress={() => onToggle('rtkPump2')}
                />

                <OverheadPushButton
                    label="CTR PUMP 1"
                    state={state.ctrPump1 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.ctrPump1Fault }}
                    onPress={() => onToggle('ctrPump1')}
                />
                <OverheadPushButton
                    label="CTR PUMP 2"
                    state={state.ctrPump2 ? 'ON' : 'OFF'}
                    lights={{ fault: faults.ctrPump2Fault }}
                    onPress={() => onToggle('ctrPump2')}
                />
            </div>

            <div className="flex justify-center mt-2">
                <OverheadPushButton
                    label="X FEED"
                    state={state.xFeed ? 'ON' : 'OFF'}
                    onPress={() => onToggle('xFeed')}
                />
            </div>
        </OverheadSection>
    );
};

export default FuelSection;
