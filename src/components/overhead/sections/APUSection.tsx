import React from 'react';
import OverheadSection from '../OverheadSection';
import OverheadPushButton from '../OverheadPushButton';

interface APUSectionProps {
    state: {
        apuMaster: boolean;
        apuStart: boolean;
    };
    lights: {
        apuAvail: boolean;
        apuOn: boolean;
    };
    onToggle: (key: string) => void;
}

const APUSection: React.FC<APUSectionProps> = ({ state, lights, onToggle }) => {
    return (
        <OverheadSection title="APU" width="narrow">
            <div className="flex flex-col gap-2 items-center">
                <OverheadPushButton
                    label="MASTER SW"
                    state={state.apuMaster ? 'ON' : 'OFF'}
                    onPress={() => onToggle('apuMaster')}
                />

                <OverheadPushButton
                    label="START"
                    state={state.apuStart ? 'ON' : 'OFF'}
                    lights={{ avail: lights.apuAvail, on: lights.apuOn }}
                    onPress={() => onToggle('apuStart')}
                    disabled={!state.apuMaster}
                />
            </div>
        </OverheadSection>
    );
};

export default APUSection;
