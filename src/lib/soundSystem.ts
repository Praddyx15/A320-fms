/**
 * Aviation Sound System
 * Provides realistic cockpit sound effects for the FMS Trainer
 */

export type SoundType =
    | 'button-click'
    | 'button-press'
    | 'switch-toggle'
    | 'warning'
    | 'caution'
    | 'success'
    | 'error'
    | 'notification'
    | 'mode-change'
    | 'data-entry'
    | 'page-turn';

interface SoundConfig {
    volume: number;
    enabled: boolean;
}

class AviationSoundSystem {
    private sounds: Map<SoundType, HTMLAudioElement> = new Map();
    private config: SoundConfig = {
        volume: 0.3,
        enabled: true,
    };

    constructor() {
        this.initializeSounds();
        this.loadConfig();
    }

    private initializeSounds() {
        // Create audio elements for each sound type
        // Using Web Audio API with generated tones for aviation-like sounds

        // Button click - short beep
        this.createTone('button-click', 800, 0.05, 'sine');

        // Button press - deeper click
        this.createTone('button-press', 600, 0.08, 'sine');

        // Switch toggle - mechanical click
        this.createTone('switch-toggle', 400, 0.1, 'square');

        // Warning - urgent beep
        this.createTone('warning', 1000, 0.3, 'square');

        // Caution - medium priority
        this.createTone('caution', 800, 0.25, 'sine');

        // Success - pleasant chime
        this.createTone('success', 1200, 0.2, 'sine');

        // Error - harsh beep
        this.createTone('error', 400, 0.3, 'sawtooth');

        // Notification - soft beep
        this.createTone('notification', 900, 0.15, 'sine');

        // Mode change - swoosh
        this.createTone('mode-change', 700, 0.2, 'sine');

        // Data entry - keyboard click
        this.createTone('data-entry', 1000, 0.04, 'sine');

        // Page turn - soft click
        this.createTone('page-turn', 600, 0.06, 'sine');
    }

    private createTone(
        type: SoundType,
        frequency: number,
        duration: number,
        waveType: OscillatorType
    ) {
        // Create a simple audio element with data URL
        // This is a placeholder - in production, you'd use actual audio files
        const audio = new Audio();

        // Generate a simple beep using Web Audio API
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = waveType;

        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(this.config.volume, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        // Store reference (simplified for this implementation)
        this.sounds.set(type, audio);
    }

    private loadConfig() {
        const stored = localStorage.getItem('fms-sound-config');
        if (stored) {
            try {
                this.config = JSON.parse(stored);
            } catch (e) {
                console.warn('Failed to load sound config');
            }
        }
    }

    private saveConfig() {
        localStorage.setItem('fms-sound-config', JSON.stringify(this.config));
    }

    public play(type: SoundType) {
        if (!this.config.enabled) return;

        try {
            // Use Web Audio API for immediate playback
            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Set frequency based on sound type
            const frequencies: Record<SoundType, number> = {
                'button-click': 800,
                'button-press': 600,
                'switch-toggle': 400,
                'warning': 1000,
                'caution': 800,
                'success': 1200,
                'error': 400,
                'notification': 900,
                'mode-change': 700,
                'data-entry': 1000,
                'page-turn': 600,
            };

            const durations: Record<SoundType, number> = {
                'button-click': 0.05,
                'button-press': 0.08,
                'switch-toggle': 0.1,
                'warning': 0.3,
                'caution': 0.25,
                'success': 0.2,
                'error': 0.3,
                'notification': 0.15,
                'mode-change': 0.2,
                'data-entry': 0.04,
                'page-turn': 0.06,
            };

            oscillator.frequency.value = frequencies[type];
            oscillator.type = type === 'error' ? 'sawtooth' : type === 'switch-toggle' ? 'square' : 'sine';

            const duration = durations[type];
            const now = audioContext.currentTime;

            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(this.config.volume, now + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

            oscillator.start(now);
            oscillator.stop(now + duration);
        } catch (e) {
            console.warn('Failed to play sound:', type, e);
        }
    }

    public setVolume(volume: number) {
        this.config.volume = Math.max(0, Math.min(1, volume));
        this.saveConfig();
    }

    public setEnabled(enabled: boolean) {
        this.config.enabled = enabled;
        this.saveConfig();
    }

    public getVolume(): number {
        return this.config.volume;
    }

    public isEnabled(): boolean {
        return this.config.enabled;
    }
}

// Singleton instance
export const soundSystem = new AviationSoundSystem();

// React hook for easy usage
export const useSound = () => {
    const play = (type: SoundType) => soundSystem.play(type);
    const setVolume = (volume: number) => soundSystem.setVolume(volume);
    const setEnabled = (enabled: boolean) => soundSystem.setEnabled(enabled);
    const getVolume = () => soundSystem.getVolume();
    const isEnabled = () => soundSystem.isEnabled();

    return {
        play,
        setVolume,
        setEnabled,
        getVolume,
        isEnabled,
    };
};
