import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Pause, 
  Play, 
  RotateCcw, 
  X, 
  Clock 
} from 'lucide-react';

interface TutorialControlsProps {
  isPaused: boolean;
  progress: number;
  elapsedTime: number;
  onPause: () => void;
  onRestart: () => void;
  onExit: () => void;
}

const TutorialControls: React.FC<TutorialControlsProps> = ({
  isPaused,
  progress,
  elapsedTime,
  onPause,
  onRestart,
  onExit,
}) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[10000] bg-cockpit-panel border-2 border-cockpit-bezel rounded-lg shadow-2xl p-3 flex items-center gap-4">
      {/* Progress */}
      <div className="flex items-center gap-2">
        <div className="text-display-cyan text-sm font-fms-display">
          PROGRESS
        </div>
        <div className="w-32 h-2 bg-cockpit-background rounded-full overflow-hidden border border-cockpit-bezel">
          <div
            className="h-full bg-display-green transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-display-white text-sm font-fms-display">
          {Math.round(progress)}%
        </div>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-2 text-display-cyan">
        <Clock className="h-4 w-4" />
        <span className="text-sm font-fms-display">{formatTime(elapsedTime)}</span>
      </div>

      {/* Divider */}
      <div className="w-px h-8 bg-cockpit-bezel" />

      {/* Controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPause}
          className="text-display-white hover:text-display-cyan"
          title={isPaused ? 'Resume' : 'Pause'}
        >
          {isPaused ? (
            <Play className="h-4 w-4" />
          ) : (
            <Pause className="h-4 w-4" />
          )}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onRestart}
          className="text-display-amber hover:text-display-amber/80"
          title="Restart Tutorial"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onExit}
          className="text-red-400 hover:text-red-300"
          title="Exit Tutorial"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Paused Indicator */}
      {isPaused && (
        <div className="flex items-center gap-2 text-display-amber text-sm animate-pulse">
          <div className="w-2 h-2 bg-display-amber rounded-full" />
          PAUSED
        </div>
      )}

      {/* Emergency Exit Notice */}
      <div className="text-display-white/50 text-xs ml-2">
        Press ESC to exit
      </div>
    </div>
  );
};

export default TutorialControls;
