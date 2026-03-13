import { useRef, useEffect, useCallback } from 'react';

export interface YokeInputData {
  pitch: number; // -100 to +100 (normalized)
  roll: number;  // -100 to +100 (normalized)
  timestamp: number;
}

export type YokeInputCallback = (data: YokeInputData) => void;

interface YokeInputConfig {
  updateRate?: number; // Hz, default 30
  smoothingAlpha?: number; // 0-1, default 0.2
  pitchLimit?: number; // degrees, default 30
  rollLimit?: number; // degrees, default 67
  autoCenter?: boolean; // default true
  autoCenterTime?: number; // ms, default 500
}

/**
 * YokeInput - Batched input handler for yoke/joystick control
 * Collects raw pointer/keyboard inputs and delivers smoothed, batched updates via RAF
 * 
 * This decouples raw input events from React rendering for optimal performance
 */
class YokeInputHandler {
  private subscribers: Set<YokeInputCallback> = new Set();
  private config: Required<YokeInputConfig>;
  private rafId: number | null = null;
  private lastUpdate: number = 0;
  
  // Raw input buffer (updated on every input event)
  private inputBuffer = {
    pitch: 0,
    roll: 0,
    timestamp: 0
  };
  
  // Smoothed output values
  private smoothed = {
    pitch: 0,
    roll: 0
  };
  
  // Auto-centering state
  private autoCenterStartTime: number | null = null;
  private autoCenterInitialPitch = 0;
  private autoCenterInitialRoll = 0;
  
  // Keyboard state
  private keysPressed = new Set<string>();
  
  constructor(config: YokeInputConfig = {}) {
    this.config = {
      updateRate: config.updateRate ?? 30,
      smoothingAlpha: config.smoothingAlpha ?? 0.2,
      pitchLimit: config.pitchLimit ?? 30,
      rollLimit: config.rollLimit ?? 67,
      autoCenter: config.autoCenter ?? true,
      autoCenterTime: config.autoCenterTime ?? 500
    };
  }
  
  /**
   * Subscribe to batched, smoothed input updates
   */
  subscribe(callback: YokeInputCallback): () => void {
    this.subscribers.add(callback);
    
    // Start RAF loop if this is first subscriber
    if (this.subscribers.size === 1 && !this.rafId) {
      this.startUpdateLoop();
    }
    
    return () => {
      this.subscribers.delete(callback);
      // Stop RAF loop if no more subscribers
      if (this.subscribers.size === 0 && this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    };
  }
  
  /**
   * Update raw input buffer (called by pointer/keyboard handlers)
   */
  updateInput(pitch: number, roll: number) {
    this.inputBuffer.pitch = this.clamp(pitch, -100, 100);
    this.inputBuffer.roll = this.clamp(roll, -100, 100);
    this.inputBuffer.timestamp = performance.now();
    
    // Reset auto-centering when input is provided
    this.autoCenterStartTime = null;
  }
  
  /**
   * Start auto-centering animation
   */
  startAutoCenter() {
    if (this.config.autoCenter && this.autoCenterStartTime === null) {
      this.autoCenterStartTime = performance.now();
      this.autoCenterInitialPitch = this.smoothed.pitch;
      this.autoCenterInitialRoll = this.smoothed.roll;
    }
  }
  
  /**
   * Request Animation Frame update loop
   */
  private startUpdateLoop() {
    const updateInterval = 1000 / this.config.updateRate;
    
    const update = (timestamp: number) => {
      // Throttle to target update rate
      if (timestamp - this.lastUpdate >= updateInterval) {
        this.processFrame(timestamp);
        this.lastUpdate = timestamp;
      }
      
      this.rafId = requestAnimationFrame(update);
    };
    
    this.rafId = requestAnimationFrame(update);
  }
  
  /**
   * Process single frame: smooth inputs, handle auto-centering, notify subscribers
   */
  private processFrame(timestamp: number) {
    let targetPitch = this.inputBuffer.pitch;
    let targetRoll = this.inputBuffer.roll;
    
    // Auto-centering
    if (this.autoCenterStartTime !== null) {
      const elapsed = timestamp - this.autoCenterStartTime;
      const progress = Math.min(elapsed / this.config.autoCenterTime, 1);
      
      // Damped spring easing
      const eased = 1 - Math.pow(1 - progress, 3);
      
      targetPitch = this.autoCenterInitialPitch * (1 - eased);
      targetRoll = this.autoCenterInitialRoll * (1 - eased);
      
      if (progress >= 1) {
        this.autoCenterStartTime = null;
        targetPitch = 0;
        targetRoll = 0;
      }
    }
    
    // Exponential smoothing
    const alpha = this.config.smoothingAlpha;
    this.smoothed.pitch += (targetPitch - this.smoothed.pitch) * alpha;
    this.smoothed.roll += (targetRoll - this.smoothed.roll) * alpha;
    
    // Notify subscribers
    const data: YokeInputData = {
      pitch: this.smoothed.pitch,
      roll: this.smoothed.roll,
      timestamp
    };
    
    this.subscribers.forEach(callback => callback(data));
  }
  
  /**
   * Handle keyboard input
   */
  handleKeyDown(key: string) {
    this.keysPressed.add(key);
    this.updateFromKeyboard();
  }
  
  handleKeyUp(key: string) {
    this.keysPressed.delete(key);
    
    if (this.keysPressed.size === 0) {
      this.startAutoCenter();
    } else {
      this.updateFromKeyboard();
    }
  }
  
  private updateFromKeyboard() {
    let pitch = 0;
    let roll = 0;
    
    if (this.keysPressed.has('ArrowUp')) pitch -= 30;
    if (this.keysPressed.has('ArrowDown')) pitch += 30;
    if (this.keysPressed.has('ArrowLeft')) roll -= 30;
    if (this.keysPressed.has('ArrowRight')) roll += 30;
    
    this.updateInput(pitch, roll);
  }
  
  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
  
  /**
   * Clean up
   */
  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.subscribers.clear();
  }
}

// Singleton instance
let globalYokeHandler: YokeInputHandler | null = null;

/**
 * Hook to use the global yoke input handler
 */
export function useYokeInput(
  callback: YokeInputCallback,
  config?: YokeInputConfig
): YokeInputHandler {
  const handlerRef = useRef<YokeInputHandler | null>(null);
  
  // Initialize handler
  useEffect(() => {
    if (!globalYokeHandler) {
      globalYokeHandler = new YokeInputHandler(config);
    }
    handlerRef.current = globalYokeHandler;
    
    return () => {
      // Don't destroy global handler on unmount
    };
  }, [config]);
  
  // Subscribe to updates
  useEffect(() => {
    if (!handlerRef.current) return;
    
    const unsubscribe = handlerRef.current.subscribe(callback);
    return unsubscribe;
  }, [callback]);
  
  return handlerRef.current!;
}

/**
 * Get the global yoke handler instance
 */
export function getYokeHandler(config?: YokeInputConfig): YokeInputHandler {
  if (!globalYokeHandler) {
    globalYokeHandler = new YokeInputHandler(config);
  }
  return globalYokeHandler;
}

export default YokeInputHandler;
