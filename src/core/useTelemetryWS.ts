import { useEffect, useRef } from 'react';
import { useStore } from '@/state/store';

// WebSocket hook for real-time telemetry from C++ engine
export const useTelemetryWS = () => {
    const store = useStore();
    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        // Connect to the C++ backend
        const connectWS = () => {
            const ws = new WebSocket('ws://localhost:9090/telemetry');

            ws.onopen = () => {
                console.log('Connected to Telemetry WebSocket Server');
            };

            ws.onmessage = (event) => {
                try {
                    const telemetryData = JSON.parse(event.data);

                    if (telemetryData.type === 'state') {
                        const state = telemetryData.data;

                        store.setControlsState({
                            pitch: state.attitude?.pitch || 0,
                            roll: state.attitude?.roll || 0,
                            heading: state.attitude?.heading || 0,
                            ias: state.velocity?.ias || 0,
                            altitude: state.position?.altitude || 0,
                            vsi: state.velocity?.vsi || 0,
                            mach: state.velocity?.mach || 0,
                            groundSpeed: state.velocity?.gs || 0,
                        });
                    }
                } catch (error) {
                    console.error('Error parsing telemetry JSON:', error);
                }
            };

            ws.onerror = (error) => {
                console.error('WebSocket Error:', error);
            };

            ws.onclose = () => {
                console.log('WebSocket closed. Reconnecting in 2 seconds...');
                setTimeout(connectWS, 2000);
            };

            wsRef.current = ws;
        };

        connectWS();

        return () => {
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, []); // Empty dependency array as store functions are stable
};
