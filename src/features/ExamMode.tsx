import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { TUTORIALS, Tutorial, ExamResult, ExamAction } from '@/data/tutorials';
import { validate, ValidationContext } from '@/lib/tutorialValidation';
import { useFMSStore } from '@/state/store';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Trophy,
  ArrowLeft,
  BarChart3,
} from 'lucide-react';

const STORAGE_KEY = 'fms_exam_results';
const EXAM_TIME_LIMIT = 600; // 10 minutes per exam

const ExamMode: React.FC = () => {
  const navigate = useNavigate();
  const [selectedExam, setSelectedExam] = useState<Tutorial | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(EXAM_TIME_LIMIT);
  const [actionLog, setActionLog] = useState<ExamAction[]>([]);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [isExamActive, setIsExamActive] = useState(false);

  const { flightData, controlsState, layoutState } = useFMSStore();

  const currentStep = selectedExam?.steps[currentStepIndex];

  // Countdown timer
  useEffect(() => {
    if (!isExamActive) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleExamTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isExamActive]);

  const buildValidationContext = useCallback((): ValidationContext => {
    const mcduState = {
      currentPage: localStorage.getItem('fms_mcdu_page') || 'INIT',
      scratchpad: localStorage.getItem('fms_mcdu_scratchpad') || '',
      lastLSKPressed: localStorage.getItem('fms_mcdu_last_lsk') || '',
    };

    return {
      mcduState,
      layoutState: { currentMode: layoutState.currentMode },
      flightData: { ...flightData, ...controlsState },
    };
  }, [layoutState.currentMode, flightData, controlsState]);

  const validateStep = useCallback(() => {
    if (!currentStep?.validation) return true;

    const context = buildValidationContext();
    return validate(currentStep.validation, context, currentStep.expectedValue);
  }, [currentStep, buildValidationContext]);

  const logAction = useCallback(
    (correct: boolean) => {
      if (!currentStep) return;

      const action: ExamAction = {
        stepId: currentStep.id,
        timestamp: Date.now(),
        action: currentStep.action,
        correct,
        timeSpent: Date.now() - startTime,
      };

      setActionLog((prev) => [...prev, action]);
    },
    [currentStep, startTime]
  );

  const handleNextStep = useCallback(() => {
    if (!selectedExam) return;

    const isCorrect = validateStep();
    logAction(isCorrect);

    if (currentStepIndex < selectedExam.steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      handleExamComplete();
    }
  }, [selectedExam, currentStepIndex, validateStep, logAction]);

  const handleExamComplete = useCallback(() => {
    if (!selectedExam) return;

    const totalSteps = selectedExam.steps.length;
    const correctSteps = actionLog.filter((log) => log.correct).length;
    const score = Math.round((correctSteps / totalSteps) * 100);
    const timeElapsed = EXAM_TIME_LIMIT - timeRemaining;

    const result: ExamResult = {
      examId: `exam_${Date.now()}`,
      tutorialId: selectedExam.id,
      score,
      totalSteps,
      correctSteps,
      timeElapsed,
      actionLog,
      completedAt: Date.now(),
    };

    // Save result
    const allResults = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    allResults.push(result);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allResults));

    setExamResult(result);
    setIsExamActive(false);
  }, [selectedExam, actionLog, timeRemaining]);

  const handleExamTimeout = useCallback(() => {
    handleExamComplete();
  }, [handleExamComplete]);

  const handleStartExam = (tutorial: Tutorial) => {
    setSelectedExam(tutorial);
    setCurrentStepIndex(0);
    setStartTime(Date.now());
    setTimeRemaining(EXAM_TIME_LIMIT);
    setActionLog([]);
    setExamResult(null);
    setIsExamActive(true);
  };

  const handleExitExam = () => {
    if (isExamActive && !examResult) {
      if (window.confirm('Are you sure you want to exit the exam? Your progress will not be saved.')) {
        setSelectedExam(null);
        setIsExamActive(false);
      }
    } else {
      setSelectedExam(null);
      setExamResult(null);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-display-green';
    if (score >= 70) return 'text-display-amber';
    return 'text-red-400';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  // Exam Results View
  if (examResult) {
    return (
      <div className="min-h-screen bg-cockpit-background p-6">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-cockpit-panel border-2 border-cockpit-bezel p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <Trophy className={`h-16 w-16 mx-auto mb-4 ${getScoreColor(examResult.score)}`} />
              <h1 className="text-4xl font-bold text-display-white mb-2">
                Exam Complete
              </h1>
              <p className="text-display-white/70">
                {selectedExam?.title}
              </p>
            </div>

            {/* Score */}
            <div className="text-center mb-8">
              <div className={`text-6xl font-bold ${getScoreColor(examResult.score)} mb-2`}>
                {examResult.score}%
              </div>
              <div className="text-2xl text-display-cyan">
                Grade: {getScoreGrade(examResult.score)}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-cockpit-background rounded p-4 text-center border border-cockpit-bezel">
                <div className="text-display-green text-3xl font-bold">
                  {examResult.correctSteps}
                </div>
                <div className="text-display-white/70 text-sm">Correct</div>
              </div>

              <div className="bg-cockpit-background rounded p-4 text-center border border-cockpit-bezel">
                <div className="text-red-400 text-3xl font-bold">
                  {examResult.totalSteps - examResult.correctSteps}
                </div>
                <div className="text-display-white/70 text-sm">Incorrect</div>
              </div>

              <div className="bg-cockpit-background rounded p-4 text-center border border-cockpit-bezel">
                <div className="text-display-cyan text-3xl font-bold">
                  {formatTime(examResult.timeElapsed)}
                </div>
                <div className="text-display-white/70 text-sm">Time</div>
              </div>
            </div>

            {/* Action Log */}
            <div className="mb-8">
              <h3 className="text-display-cyan text-lg font-bold mb-4">Step Results</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {examResult.actionLog.map((log, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-cockpit-background rounded p-3 border border-cockpit-bezel"
                  >
                    <div className="flex items-center gap-3">
                      {log.correct ? (
                        <CheckCircle2 className="h-5 w-5 text-display-green" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-400" />
                      )}
                      <span className="text-display-white text-sm">
                        Step {index + 1}: {log.stepId}
                      </span>
                    </div>
                    <span className="text-display-cyan text-sm">
                      {Math.floor(log.timeSpent / 1000)}s
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => navigate('/fms-trainer')}
                className="flex-1 text-display-white"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to A320 Trainer
              </Button>

              <Button
                variant="default"
                onClick={() => selectedExam && handleStartExam(selectedExam)}
                className="flex-1 bg-display-cyan text-cockpit-background hover:bg-display-cyan/90"
              >
                Retake Exam
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Active Exam View
  if (isExamActive && selectedExam && currentStep) {
    const progress = ((currentStepIndex + 1) / selectedExam.steps.length) * 100;

    return (
      <div className="min-h-screen bg-cockpit-background p-6">
        {/* Exam Header */}
        <div className="max-w-4xl mx-auto mb-6">
          <Card className="bg-cockpit-panel border-2 border-cockpit-bezel p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-display-cyan font-bold text-lg">{selectedExam.title}</h2>
                <div className="text-display-white/70 text-sm">
                  Step {currentStepIndex + 1} of {selectedExam.steps.length}
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-display-white text-sm mb-1">Time Remaining</div>
                  <div className={`text-2xl font-bold font-fms-display ${timeRemaining < 60 ? 'text-red-400 animate-pulse' : 'text-display-cyan'}`}>
                    <Clock className="h-5 w-5 inline mr-2" />
                    {formatTime(timeRemaining)}
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleExitExam}
                  className="text-red-400 hover:text-red-300"
                >
                  Exit Exam
                </Button>
              </div>
            </div>

            <Progress value={progress} className="mt-4 h-2" />
          </Card>
        </div>

        {/* Current Step */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-cockpit-panel border-2 border-cockpit-bezel p-8">
            <h3 className="text-display-white text-2xl font-bold mb-4">
              {currentStep.title}
            </h3>
            <p className="text-display-white text-lg mb-8">
              {currentStep.instructions}
            </p>

            <div className="bg-display-amber/10 border border-display-amber/30 rounded p-4 mb-6">
              <p className="text-display-amber text-sm">
                <strong>Note:</strong> No hints are provided during exam mode. Complete each step to the best of your ability.
              </p>
            </div>

            <Button
              variant="default"
              onClick={handleNextStep}
              className="w-full bg-display-green text-cockpit-background hover:bg-display-green/90"
            >
              Submit Answer
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // Exam Selection View
  return (
    <div className="min-h-screen bg-cockpit-background p-6">
      <div className="max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/fms-trainer')}
          className="text-display-cyan hover:text-display-cyan/80 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to A320 Trainer
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-display-white mb-2 flex items-center gap-3">
            <BarChart3 className="h-10 w-10 text-display-cyan" />
            FMS Certification Exam
          </h1>
          <p className="text-display-white/70">
            Test your knowledge with timed exams. No hints, no skips - just your skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TUTORIALS.map((tutorial) => (
            <Card
              key={tutorial.id}
              className="bg-cockpit-panel border-2 border-cockpit-bezel p-6 hover:border-display-cyan transition-colors cursor-pointer"
              onClick={() => handleStartExam(tutorial)}
            >
              <h3 className="text-xl font-bold text-display-white mb-2">
                {tutorial.title}
              </h3>
              <p className="text-display-white/70 text-sm mb-4">
                {tutorial.description}
              </p>
              <div className="flex items-center gap-2 text-display-cyan text-sm mb-4">
                <Clock className="h-4 w-4" />
                {EXAM_TIME_LIMIT / 60} minutes
              </div>
              <Button
                variant="default"
                className="w-full bg-display-cyan text-cockpit-background hover:bg-display-cyan/90"
              >
                Start Exam
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExamMode;
