import React, { useState } from 'react';
import ElectricalSection from './sections/ElectricalSection';
import FuelSection from './sections/FuelSection';
import APUSection from './sections/APUSection';
import AirCondSection from './sections/AirCondSection';
import ADIRSSection from './sections/ADIRSSection';
import AntiIceSection from './sections/AntiIceSection';
import LightsSection from './sections/LightsSection';
import SignsSection from './sections/SignsSection';

interface OverheadPanelState {
    // ADIRS
    ir1: number;
    ir2: number;
    ir3: number;
    adr1: boolean;
    adr2: boolean;
    adr3: boolean;

    // Electrical
    bat1: boolean;
    bat2: boolean;
    gen1: boolean;
    gen2: boolean;
    apuGen: boolean;
    busTie: boolean;
    extPwr: boolean;
    galley: boolean;
    commercial: boolean;

    // Fuel
    ltkPump1: boolean;
    ltkPump2: boolean;
    rtkPump1: boolean;
    rtkPump2: boolean;
    ctrPump1: boolean;
    ctrPump2: boolean;
    xFeed: boolean;

    // APU
    apuMaster: boolean;
    apuStart: boolean;

    // Air Conditioning
    pack1: boolean;
    pack2: boolean;
    apuBleed: boolean;
    eng1Bleed: boolean;
    eng2Bleed: boolean;
    xBleed: boolean;

    // Anti-Ice
    wingAntiIce: boolean;
    eng1AntiIce: boolean;
    eng2AntiIce: boolean;
    probeHeat: boolean;

    // Lights
    strobe: number;
    navLogo: boolean;
    rwyTurnOff: boolean;
    landL: boolean;
    landR: boolean;
    nose: boolean;

    // Signs
    noSmoking: number;
    seatBelts: number;
    emerExitLt: number;
}

const defaultState: OverheadPanelState = {
    ir1: 1, ir2: 1, ir3: 1,
    adr1: true, adr2: true, adr3: true,
    bat1: true, bat2: true,
    gen1: false, gen2: false,
    apuGen: false, busTie: true, extPwr: false,
    galley: true, commercial: true,
    ltkPump1: true, ltkPump2: true,
    rtkPump1: true, rtkPump2: true,
    ctrPump1: false, ctrPump2: false,
    xFeed: false,
    apuMaster: false, apuStart: false,
    pack1: true, pack2: true,
    apuBleed: false, eng1Bleed: true, eng2Bleed: true, xBleed: false,
    wingAntiIce: false, eng1AntiIce: false, eng2AntiIce: false, probeHeat: true,
    strobe: 0, navLogo: true, rwyTurnOff: false,
    landL: false, landR: false, nose: false,
    noSmoking: 0, seatBelts: 0, emerExitLt: 0
};

const OverheadPanel: React.FC = () => {
    const [state, setState] = useState<OverheadPanelState>(defaultState);
    const [faults] = useState({
        bat1Fault: false, bat2Fault: false,
        gen1Fault: false, gen2Fault: false,
        apuGenFault: false, busTieFault: false,
        ltkPump1Fault: false, ltkPump2Fault: false,
        rtkPump1Fault: false, rtkPump2Fault: false,
        ctrPump1Fault: false, ctrPump2Fault: false,
        pack1Fault: false, pack2Fault: false,
        apuBleedFault: false, eng1BleedFault: false, eng2BleedFault: false,
        wingFault: false, eng1Fault: false, eng2Fault: false
    });

    const handleToggle = (key: keyof OverheadPanelState) => {
        setState(prev => ({
            ...prev,
            [key]: typeof prev[key] === 'boolean' ? !prev[key] : prev[key]
        }));
    };

    const handleRotaryChange = (key: keyof OverheadPanelState, position: number) => {
        setState(prev => ({ ...prev, [key]: position }));
    };

    const handlePositionChange = (key: keyof OverheadPanelState, position: number) => {
        setState(prev => ({ ...prev, [key]: position }));
    };

    return (
        <div className="w-full h-full bg-[#1a1a1a] p-6 overflow-auto">
            <div className="max-w-[1400px] mx-auto">
                {/* Overhead Panel Grid */}
                <div className="flex flex-wrap gap-4 justify-center">
                    {/* Left Section */}
                    <div className="flex flex-col gap-4">
                        <ADIRSSection
                            state={{
                                ir1: state.ir1,
                                ir2: state.ir2,
                                ir3: state.ir3,
                                adr1: state.adr1,
                                adr2: state.adr2,
                                adr3: state.adr3
                            }}
                            onRotaryChange={handleRotaryChange}
                            onToggle={handleToggle}
                        />
                    </div>

                    {/* Center-Left Section */}
                    <div className="flex flex-col gap-4">
                        <ElectricalSection
                            state={{
                                bat1: state.bat1,
                                bat2: state.bat2,
                                gen1: state.gen1,
                                gen2: state.gen2,
                                apuGen: state.apuGen,
                                busTie: state.busTie,
                                extPwr: state.extPwr,
                                galley: state.galley,
                                commercial: state.commercial
                            }}
                            faults={{
                                bat1Fault: faults.bat1Fault,
                                bat2Fault: faults.bat2Fault,
                                gen1Fault: faults.gen1Fault,
                                gen2Fault: faults.gen2Fault,
                                apuGenFault: faults.apuGenFault,
                                busTieFault: faults.busTieFault
                            }}
                            avail={{
                                apuGenAvail: state.apuMaster && state.apuStart,
                                extPwrAvail: true
                            }}
                            onToggle={handleToggle}
                        />
                    </div>

                    {/* Center Section */}
                    <div className="flex flex-col gap-4">
                        <FuelSection
                            state={{
                                ltkPump1: state.ltkPump1,
                                ltkPump2: state.ltkPump2,
                                rtkPump1: state.rtkPump1,
                                rtkPump2: state.rtkPump2,
                                ctrPump1: state.ctrPump1,
                                ctrPump2: state.ctrPump2,
                                xFeed: state.xFeed
                            }}
                            faults={{
                                ltkPump1Fault: faults.ltkPump1Fault,
                                ltkPump2Fault: faults.ltkPump2Fault,
                                rtkPump1Fault: faults.rtkPump1Fault,
                                rtkPump2Fault: faults.rtkPump2Fault,
                                ctrPump1Fault: faults.ctrPump1Fault,
                                ctrPump2Fault: faults.ctrPump2Fault
                            }}
                            onToggle={handleToggle}
                        />

                        <APUSection
                            state={{
                                apuMaster: state.apuMaster,
                                apuStart: state.apuStart
                            }}
                            lights={{
                                apuAvail: state.apuMaster,
                                apuOn: state.apuStart
                            }}
                            onToggle={handleToggle}
                        />
                    </div>

                    {/* Center-Right Section */}
                    <div className="flex flex-col gap-4">
                        <AirCondSection
                            state={{
                                pack1: state.pack1,
                                pack2: state.pack2,
                                apuBleed: state.apuBleed,
                                eng1Bleed: state.eng1Bleed,
                                eng2Bleed: state.eng2Bleed,
                                xBleed: state.xBleed
                            }}
                            faults={{
                                pack1Fault: faults.pack1Fault,
                                pack2Fault: faults.pack2Fault,
                                apuBleedFault: faults.apuBleedFault,
                                eng1BleedFault: faults.eng1BleedFault,
                                eng2BleedFault: faults.eng2BleedFault
                            }}
                            onToggle={handleToggle}
                        />
                    </div>

                    {/* Right Section */}
                    <div className="flex flex-col gap-4">
                        <AntiIceSection
                            state={{
                                wingAntiIce: state.wingAntiIce,
                                eng1AntiIce: state.eng1AntiIce,
                                eng2AntiIce: state.eng2AntiIce,
                                probeHeat: state.probeHeat
                            }}
                            faults={{
                                wingFault: faults.wingFault,
                                eng1Fault: faults.eng1Fault,
                                eng2Fault: faults.eng2Fault
                            }}
                            onToggle={handleToggle}
                        />

                        <LightsSection
                            state={{
                                strobe: state.strobe,
                                navLogo: state.navLogo,
                                rwyTurnOff: state.rwyTurnOff,
                                landL: state.landL,
                                landR: state.landR,
                                nose: state.nose
                            }}
                            onStrobeChange={(pos) => handlePositionChange('strobe', pos)}
                            onToggle={handleToggle}
                        />

                        <SignsSection
                            state={{
                                noSmoking: state.noSmoking,
                                seatBelts: state.seatBelts,
                                emerExitLt: state.emerExitLt
                            }}
                            onNoSmokingChange={(pos) => handlePositionChange('noSmoking', pos)}
                            onSeatBeltsChange={(pos) => handlePositionChange('seatBelts', pos)}
                            onEmerExitChange={(pos) => handlePositionChange('emerExitLt', pos)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OverheadPanel;
