import React, { useState } from 'react';
import { StandardModal } from '@/components/ui/StandardModal';
import { StandardButton } from '@/components/ui/StandardButton';
import { DEMO_SCENARIOS, DemoScenario, loadDemoScenario } from '@/data/demoScenarios';
import { useFMSStore } from '@/state/store';
import { Play, Clock, TrendingUp, Award, Plane } from 'lucide-react';
import { cn } from '@/lib/utils';
import { soundSystem } from '@/lib/soundSystem';

interface DemoSelectorProps {
    isOpen: boolean;
    onClose: () => void;
}

export const DemoSelector: React.FC<DemoSelectorProps> = ({ isOpen, onClose }) => {
    const [selectedScenario, setSelectedScenario] = useState<DemoScenario | null>(null);
    const { setFlightData, setControlsState, setSystemsState } = useFMSStore();

    const loadScenario = (scenario: DemoScenario) => {
        soundSystem.play('mode-change');

        // Load flight data - setFlightData takes (key, value)
        setFlightData('departure', scenario.initialState.departure);
        setFlightData('destination', scenario.initialState.destination);
        setFlightData('cruiseAltitude', scenario.initialState.altitude);

        // Load controls state
        setControlsState({
            altitude: scenario.initialState.altitude,
            ias: scenario.initialState.speed,
            heading: scenario.initialState.heading,
            vsi: scenario.initialState.verticalSpeed,
            mach: scenario.initialState.speed / 661.47, // Approximate
            pitch: scenario.initialState.verticalSpeed > 0 ? 5 : scenario.initialState.verticalSpeed < 0 ? -3 : 0,
            roll: 0,
            yaw: 0,
            groundSpeed: scenario.initialState.speed,
            engine1Thrust: scenario.initialState.engines[0].n1,
            engine2Thrust: scenario.initialState.engines[1].n1,
        });

        // Load systems state - remove invalid properties
        setSystemsState({
            hydraulic: {
                green: scenario.initialState.engines[0].n1 > 50,
                yellow: scenario.initialState.engines[1].n1 > 50,
                blue: true,
            },
            electrical: {
                gen1: scenario.initialState.engines[0].n1 > 50,
                gen2: scenario.initialState.engines[1].n1 > 50,
                apu: scenario.initialState.flightPhase === 'preflight',
            },
            gnss: {
                active: true,
                drift: 0,
            },
        });

        soundSystem.play('success');
        onClose();
    };

    const getCategoryIcon = (category: DemoScenario['category']) => {
        switch (category) {
            case 'departure': return '🛫';
            case 'cruise': return '✈️';
            case 'approach': return '🛬';
            case 'emergency': return '⚠️';
            case 'training': return '📚';
        }
    };

    const getDifficultyColor = (difficulty: DemoScenario['difficulty']) => {
        switch (difficulty) {
            case 'beginner': return 'text-display-green';
            case 'intermediate': return 'text-display-amber';
            case 'advanced': return 'text-display-red';
        }
    };

    return (
        <StandardModal
            isOpen={isOpen}
            onClose={onClose}
            title="DEMO SCENARIOS - INVESTOR PRESENTATION"
            size="xl"
        >
            <div className="space-y-6">
                {/* Info Banner */}
                <div className="bg-gradient-to-r from-display-cyan/20 to-display-green/20 border-l-4 border-display-cyan rounded p-4">
                    <div className="flex items-start gap-3">
                        <Plane className="w-6 h-6 text-display-cyan flex-shrink-0 mt-1" />
                        <div>
                            <div className="text-display-cyan font-mono font-bold text-sm mb-1">
                                PROFESSIONAL FLIGHT SCENARIOS
                            </div>
                            <div className="text-gray-300 text-xs font-mono">
                                Pre-configured realistic scenarios designed to showcase the full capabilities of the A320neo FMS Trainer.
                                Each scenario includes complete aircraft state, weather conditions, and flight plan.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scenarios Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DEMO_SCENARIOS.map((scenario) => (
                        <div
                            key={scenario.id}
                            className={cn(
                                'bg-cockpit-bezel border-2 rounded-lg p-4 transition-all duration-200 cursor-pointer',
                                selectedScenario?.id === scenario.id
                                    ? 'border-display-cyan shadow-lg shadow-cyan-500/20'
                                    : 'border-cockpit-panel hover:border-display-cyan/50'
                            )}
                            onClick={() => setSelectedScenario(scenario)}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl">{getCategoryIcon(scenario.category)}</span>
                                    <div>
                                        <h3 className="text-display-white font-mono font-bold text-sm">
                                            {scenario.name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={cn('text-xs font-mono font-bold uppercase', getDifficultyColor(scenario.difficulty))}>
                                                {scenario.difficulty}
                                            </span>
                                            <span className="text-gray-500 text-xs">•</span>
                                            <span className="text-gray-400 text-xs font-mono flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {scenario.duration} min
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-gray-400 text-xs font-mono mb-3 line-clamp-2">
                                {scenario.description}
                            </p>

                            {/* Highlights */}
                            <div className="space-y-1 mb-3">
                                {scenario.highlights.slice(0, 3).map((highlight, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-xs">
                                        <div className="w-1 h-1 rounded-full bg-display-cyan" />
                                        <span className="text-gray-400 font-mono">{highlight}</span>
                                    </div>
                                ))}
                                {scenario.highlights.length > 3 && (
                                    <div className="text-xs text-display-cyan font-mono">
                                        +{scenario.highlights.length - 3} more features
                                    </div>
                                )}
                            </div>

                            {/* Flight Info */}
                            <div className="flex items-center gap-3 text-xs font-mono pt-3 border-t border-cockpit-panel">
                                <div className="flex items-center gap-1">
                                    <span className="text-gray-500">FROM:</span>
                                    <span className="text-display-green font-bold">{scenario.initialState.departure}</span>
                                </div>
                                <span className="text-gray-600">→</span>
                                <div className="flex items-center gap-1">
                                    <span className="text-gray-500">TO:</span>
                                    <span className="text-display-green font-bold">{scenario.initialState.destination}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Selected Scenario Details */}
                {selectedScenario && (
                    <div className="bg-cockpit-panel border-2 border-display-cyan rounded-lg p-4 animate-in fade-in duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-display-cyan font-mono font-bold text-sm">
                                SELECTED: {selectedScenario.name}
                            </h4>
                            <StandardButton
                                variant="primary"
                                size="md"
                                onClick={() => loadScenario(selectedScenario)}
                            >
                                <Play className="w-4 h-4" />
                                Load Scenario
                            </StandardButton>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <div className="bg-cockpit-bezel rounded p-2">
                                <div className="text-gray-500 text-[10px] font-mono mb-1">ALTITUDE</div>
                                <div className="text-display-cyan font-mono text-sm font-bold">
                                    {selectedScenario.initialState.altitude.toLocaleString()} FT
                                </div>
                            </div>
                            <div className="bg-cockpit-bezel rounded p-2">
                                <div className="text-gray-500 text-[10px] font-mono mb-1">SPEED</div>
                                <div className="text-display-cyan font-mono text-sm font-bold">
                                    {selectedScenario.initialState.speed} KTS
                                </div>
                            </div>
                            <div className="bg-cockpit-bezel rounded p-2">
                                <div className="text-gray-500 text-[10px] font-mono mb-1">FUEL</div>
                                <div className="text-display-cyan font-mono text-sm font-bold">
                                    {selectedScenario.initialState.fuel.toLocaleString()} KG
                                </div>
                            </div>
                            <div className="bg-cockpit-bezel rounded p-2">
                                <div className="text-gray-500 text-[10px] font-mono mb-1">PHASE</div>
                                <div className="text-display-green font-mono text-sm font-bold uppercase">
                                    {selectedScenario.initialState.flightPhase}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Tips */}
                <div className="bg-cockpit-bezel rounded p-3 border-l-2 border-display-amber">
                    <div className="text-display-amber text-xs font-mono font-bold mb-1">
                        💡 INVESTOR DEMO TIPS
                    </div>
                    <ul className="text-gray-400 text-xs font-mono space-y-1">
                        <li>• Start with "Investor Showcase Flight" for quick 10-min demo</li>
                        <li>• Use "Paris CDG Departure" to show complete takeoff sequence</li>
                        <li>• "ILS Approach" demonstrates advanced autoland capabilities</li>
                        <li>• "Engine Failure" showcases emergency procedures and safety</li>
                    </ul>
                </div>
            </div>
        </StandardModal>
    );
};
