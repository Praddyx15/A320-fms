import React, { useEffect, useState, useCallback } from 'react';
import { Tutorial, TutorialProgress, TutorialStep } from '@/data/tutorials';
import { validate, ValidationContext } from '@/lib/tutorialValidation';
import { useFMSStore } from '@/state/store';
import { useLayoutStore } from '@/state/layoutStore';
import TutorialOverlay from './TutorialOverlay';
import TutorialPanel from './TutorialPanel';
import TutorialControls from './TutorialControls';

interface TutorialEngineProps {
  tutorial: Tutorial;
  onComplete: (progress: TutorialProgress) => void;
  onExit: () => void;
}

const STORAGE_KEY = 'fms_tutorial_progress';

const TutorialEngine: React.FC<TutorialEngineProps> = ({
  tutorial,
  onComplete,
  onExit,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [startTime] = useState(Date.now());
  const [stepStartTime, setStepStartTime] = useState(Date.now());
  const [stepTimeouts, setStepTimeouts] = useState<Record<string, NodeJS.Timeout>>({});
  const [isValidated, setIsValidated] = useState(false);

  // Store subscriptions
  const { flightData, controlsState } = useFMSStore();
  const { currentMode } = useLayoutStore();

  const currentStep = tutorial.steps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / tutorial.steps.length) * 100;

  // Build validation context from current state
  const buildValidationContext = useCallback((): ValidationContext => {
    // Get MCDU state from localStorage (simulated)
    const mcduState = {
      currentPage: localStorage.getItem('fms_mcdu_page') || 'INIT',
      scratchpad: localStorage.getItem('fms_mcdu_scratchpad') || '',
      lastLSKPressed: localStorage.getItem('fms_mcdu_last_lsk') || '',
    };

    return {
      mcduState,
      layoutState: { currentMode },
      flightData: { ...flightData, ...controlsState },
    };
  }, [currentMode, flightData, controlsState]);

  // Validate current step
  const validateStep = useCallback(() => {
    if (!currentStep.validation) {
      return true; // No validation required
    }

    const context = buildValidationContext();
    const isValid = validate(
      currentStep.validation,
      context,
      currentStep.expectedValue
    );

    return isValid;
  }, [currentStep, buildValidationContext]);

  // Auto-advance when validation passes
  useEffect(() => {
    if (isPaused) return;
    if (currentStep.action === 'observe') return; // Manual advance only

    const checkInterval = setInterval(() => {
      if (validateStep()) {
        setIsValidated(true);
        // Auto-advance after 1 second
        setTimeout(() => {
          handleNext();
        }, 1000);
        clearInterval(checkInterval);
      }
    }, 500);

    return () => clearInterval(checkInterval);
  }, [currentStep, isPaused, validateStep]);

  // Handle step timeout
  useEffect(() => {
    if (!currentStep.timeout || isPaused) return;

    const timeoutId = setTimeout(() => {
      console.warn(`Step timeout: ${currentStep.id}`);
      // Optionally show hint or allow skip
    }, currentStep.timeout * 1000);

    setStepTimeouts((prev) => ({ ...prev, [currentStep.id]: timeoutId }));

    return () => {
      clearTimeout(timeoutId);
    };
  }, [currentStep, isPaused]);

  // Save progress to localStorage
  const saveProgress = useCallback(() => {
    const progress: TutorialProgress = {
      tutorialId: tutorial.id,
      currentStep: currentStepIndex,
      completed: currentStepIndex >= tutorial.steps.length - 1,
      startedAt: startTime,
      completedAt: currentStepIndex >= tutorial.steps.length - 1 ? Date.now() : undefined,
    };

    const allProgress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    allProgress[tutorial.id] = progress;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
  }, [tutorial.id, currentStepIndex, startTime, tutorial.steps.length]);

  const handleNext = useCallback(() => {
    if (currentStepIndex < tutorial.steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      setStepStartTime(Date.now());
      setIsValidated(false);
      saveProgress();
    } else {
      // Tutorial complete
      const finalProgress: TutorialProgress = {
        tutorialId: tutorial.id,
        currentStep: tutorial.steps.length - 1,
        completed: true,
        startedAt: startTime,
        completedAt: Date.now(),
        score: 100, // Could be calculated based on performance
      };
      saveProgress();
      onComplete(finalProgress);
    }
  }, [currentStepIndex, tutorial, startTime, saveProgress, onComplete]);

  const handlePrevious = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      setStepStartTime(Date.now());
      setIsValidated(false);
      saveProgress();
    }
  }, [currentStepIndex, saveProgress]);

  const handleSkip = useCallback(() => {
    if (currentStep.allowSkip) {
      handleNext();
    }
  }, [currentStep, handleNext]);

  const handlePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const handleRestart = useCallback(() => {
    setCurrentStepIndex(0);
    setStepStartTime(Date.now());
    setIsValidated(false);
    saveProgress();
  }, [saveProgress]);

  const handleExit = useCallback(() => {
    if (window.confirm('Are you sure you want to exit this tutorial? Your progress will be saved.')) {
      saveProgress();
      onExit();
    }
  }, [saveProgress, onExit]);

  return (
    <>
      <TutorialOverlay
        targetSelector={currentStep.targetSelector}
        isActive={!isPaused}
      />
      
      <TutorialPanel
        step={currentStep}
        stepNumber={currentStepIndex + 1}
        totalSteps={tutorial.steps.length}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSkip={handleSkip}
        isValidated={isValidated}
        canGoNext={currentStep.action === 'observe' || isValidated}
        canGoPrevious={currentStepIndex > 0}
        canSkip={currentStep.allowSkip || false}
      />
      
      <TutorialControls
        isPaused={isPaused}
        progress={progress}
        elapsedTime={Math.floor((Date.now() - startTime) / 1000)}
        onPause={handlePause}
        onRestart={handleRestart}
        onExit={handleExit}
      />
    </>
  );
};

export default TutorialEngine;
