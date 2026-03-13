import React, { useState } from 'react';
import { TutorialStep } from '@/data/tutorials';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  ChevronLeft, 
  ChevronRight, 
  SkipForward, 
  Lightbulb,
  CheckCircle2,
  Clock,
  Target,
} from 'lucide-react';

interface TutorialPanelProps {
  step: TutorialStep;
  stepNumber: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  onSkip: () => void;
  isValidated: boolean;
  canGoNext: boolean;
  canGoPrevious: boolean;
  canSkip: boolean;
}

const TutorialPanel: React.FC<TutorialPanelProps> = ({
  step,
  stepNumber,
  totalSteps,
  onNext,
  onPrevious,
  onSkip,
  isValidated,
  canGoNext,
  canGoPrevious,
  canSkip,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showHint, setShowHint] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  const getActionIcon = () => {
    switch (step.action) {
      case 'click':
        return <Target className="h-4 w-4" />;
      case 'input':
        return <Target className="h-4 w-4" />;
      case 'observe':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'wait':
        return <Clock className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getActionLabel = () => {
    switch (step.action) {
      case 'click':
        return 'Click Required';
      case 'input':
        return 'Input Required';
      case 'observe':
        return 'Observation';
      case 'wait':
        return 'Please Wait';
      default:
        return '';
    }
  };

  return (
    <Card
      className="fixed z-[10000] w-[400px] bg-cockpit-panel border-2 border-cockpit-bezel shadow-2xl cursor-move select-none"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-cockpit-bezel pb-3">
          <div>
            <div className="text-display-cyan font-fms-display text-sm">
              STEP {stepNumber} OF {totalSteps}
            </div>
            <h3 className="text-display-white font-semibold text-lg mt-1">
              {step.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-display-green">
            {getActionIcon()}
            <span className="text-xs">{getActionLabel()}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <Progress 
          value={(stepNumber / totalSteps) * 100} 
          className="h-2"
        />

        {/* Instructions */}
        <div className="bg-cockpit-background rounded p-3 border border-cockpit-bezel/50">
          <p className="text-display-white text-sm leading-relaxed">
            {step.instructions}
          </p>
        </div>

        {/* Validation Status */}
        {isValidated && (
          <div className="flex items-center gap-2 text-display-green text-sm animate-fade-in">
            <CheckCircle2 className="h-5 w-5" />
            <span>Step completed! Advancing...</span>
          </div>
        )}

        {/* Hint Section */}
        {step.hint && (
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHint(!showHint)}
              className="text-display-cyan hover:text-display-cyan/80 p-0 h-auto"
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
            
            {showHint && (
              <div className="bg-display-cyan/10 border border-display-cyan/30 rounded p-3 animate-fade-in">
                <p className="text-display-cyan text-sm">{step.hint}</p>
              </div>
            )}
          </div>
        )}

        {/* Timeout Warning */}
        {step.timeout && (
          <div className="text-display-amber text-xs flex items-center gap-2">
            <Clock className="h-3 w-3" />
            Step timeout: {step.timeout}s
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-cockpit-bezel">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrevious}
            disabled={!canGoPrevious}
            className="text-display-white"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          <div className="flex gap-2">
            {canSkip && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onSkip}
                className="text-display-amber hover:text-display-amber/80"
              >
                <SkipForward className="h-4 w-4 mr-1" />
                Skip
              </Button>
            )}

            <Button
              variant="default"
              size="sm"
              onClick={onNext}
              disabled={!canGoNext}
              className="bg-display-green text-cockpit-background hover:bg-display-green/90"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TutorialPanel;
