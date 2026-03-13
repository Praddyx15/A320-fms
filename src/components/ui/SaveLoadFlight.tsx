import React, { useState } from 'react';
import { Save, FolderOpen, Clock } from 'lucide-react';
import { StandardModal } from '@/components/ui/StandardModal';
import { StandardButton } from '@/components/ui/StandardButton';
import { useFMSStore } from '@/state/store';
import { soundSystem } from '@/lib/soundSystem';

interface SavedFlight {
    id: string;
    name: string;
    timestamp: number;
    state: {
        flightData: any;
        controlsState: any;
        systemsState: any;
    };
    thumbnail?: string;
}

const STORAGE_KEY = 'fms-saved-flights';

export const SaveLoadFlight: React.FC = () => {
    const [showSaveModal, setShowSaveModal] = useState(false);
    const [showLoadModal, setShowLoadModal] = useState(false);
    const [flightName, setFlightName] = useState('');
    const [savedFlights, setSavedFlights] = useState<SavedFlight[]>([]);

    const { flightData, controlsState, systemsState, setFlightData, setControlsState, setSystemsState } = useFMSStore();

    React.useEffect(() => {
        loadSavedFlights();
    }, []);

    const loadSavedFlights = () => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setSavedFlights(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to load saved flights');
            }
        }
    };

    const saveFlight = () => {
        if (!flightName.trim()) {
            soundSystem.play('error');
            return;
        }

        const newFlight: SavedFlight = {
            id: `flight-${Date.now()}`,
            name: flightName,
            timestamp: Date.now(),
            state: {
                flightData,
                controlsState,
                systemsState,
            },
        };

        const updated = [...savedFlights, newFlight];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        setSavedFlights(updated);

        soundSystem.play('success');
        setFlightName('');
        setShowSaveModal(false);
    };

    const loadFlight = (flight: SavedFlight) => {
        setFlightData(flight.state.flightData);
        setControlsState(flight.state.controlsState);
        setSystemsState(flight.state.systemsState);

        soundSystem.play('success');
        setShowLoadModal(false);
    };

    const deleteFlight = (id: string) => {
        const updated = savedFlights.filter(f => f.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        setSavedFlights(updated);
        soundSystem.play('button-click');
    };

    return (
        <>
            {/* Save Button */}
            <button
                onClick={() => setShowSaveModal(true)}
                className="p-2 hover:bg-cockpit-bezel rounded transition-colors"
                title="Save Flight (Ctrl+S)"
            >
                <Save className="w-5 h-5 text-display-cyan" />
            </button>

            {/* Load Button */}
            <button
                onClick={() => {
                    loadSavedFlights();
                    setShowLoadModal(true);
                }}
                className="p-2 hover:bg-cockpit-bezel rounded transition-colors"
                title="Load Flight (Ctrl+O)"
            >
                <FolderOpen className="w-5 h-5 text-display-cyan" />
            </button>

            {/* Save Modal */}
            <StandardModal
                isOpen={showSaveModal}
                onClose={() => setShowSaveModal(false)}
                title="SAVE FLIGHT"
                size="md"
            >
                <div className="space-y-4">
                    <div>
                        <label className="text-display-cyan font-mono text-sm font-bold mb-2 block">
                            Flight Name
                        </label>
                        <input
                            type="text"
                            value={flightName}
                            onChange={(e) => setFlightName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && saveFlight()}
                            placeholder="e.g., Paris to London - Cruise"
                            className="w-full bg-cockpit-bezel border border-cockpit-panel rounded px-3 py-2 text-display-white font-mono text-sm focus:border-display-cyan focus:outline-none"
                            autoFocus
                        />
                    </div>

                    <div className="bg-cockpit-bezel rounded p-3 space-y-2">
                        <div className="text-xs font-mono text-gray-500">CURRENT STATE</div>
                        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                            <div>
                                <span className="text-gray-500">FROM:</span>{' '}
                                <span className="text-display-green">{flightData.departure || 'N/A'}</span>
                            </div>
                            <div>
                                <span className="text-gray-500">TO:</span>{' '}
                                <span className="text-display-green">{flightData.destination || 'N/A'}</span>
                            </div>
                            <div>
                                <span className="text-gray-500">ALT:</span>{' '}
                                <span className="text-display-cyan">{Math.round(controlsState.altitude)} FT</span>
                            </div>
                            <div>
                                <span className="text-gray-500">SPD:</span>{' '}
                                <span className="text-display-cyan">{Math.round(controlsState.ias)} KTS</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2 justify-end">
                        <StandardButton variant="ghost" onClick={() => setShowSaveModal(false)}>
                            Cancel
                        </StandardButton>
                        <StandardButton variant="primary" onClick={saveFlight}>
                            <Save className="w-4 h-4" />
                            Save Flight
                        </StandardButton>
                    </div>
                </div>
            </StandardModal>

            {/* Load Modal */}
            <StandardModal
                isOpen={showLoadModal}
                onClose={() => setShowLoadModal(false)}
                title="LOAD FLIGHT"
                size="lg"
            >
                <div className="space-y-4">
                    {savedFlights.length === 0 ? (
                        <div className="text-center py-8">
                            <FolderOpen className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                            <div className="text-gray-500 font-mono text-sm">No saved flights</div>
                            <div className="text-gray-600 font-mono text-xs mt-1">
                                Save your current flight to load it later
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-2 max-h-96 overflow-y-auto">
                            {savedFlights.map((flight) => (
                                <div
                                    key={flight.id}
                                    className="bg-cockpit-bezel border border-cockpit-panel rounded p-3 hover:border-display-cyan transition-colors"
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <div className="text-display-white font-mono font-bold text-sm">
                                                {flight.name}
                                            </div>
                                            <div className="text-gray-500 font-mono text-xs flex items-center gap-1 mt-1">
                                                <Clock className="w-3 h-3" />
                                                {new Date(flight.timestamp).toLocaleString()}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-3">
                                        <div>
                                            <span className="text-gray-500">FROM:</span>{' '}
                                            <span className="text-display-green">
                                                {flight.state.flightData.departure || 'N/A'}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">TO:</span>{' '}
                                            <span className="text-display-green">
                                                {flight.state.flightData.destination || 'N/A'}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">ALT:</span>{' '}
                                            <span className="text-display-cyan">
                                                {Math.round(flight.state.controlsState.altitude)} FT
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">SPD:</span>{' '}
                                            <span className="text-display-cyan">
                                                {Math.round(flight.state.controlsState.ias)} KTS
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <StandardButton
                                            variant="primary"
                                            size="sm"
                                            onClick={() => loadFlight(flight)}
                                            className="flex-1"
                                        >
                                            Load Flight
                                        </StandardButton>
                                        <StandardButton
                                            variant="danger"
                                            size="sm"
                                            onClick={() => deleteFlight(flight.id)}
                                        >
                                            Delete
                                        </StandardButton>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </StandardModal>
        </>
    );
};
