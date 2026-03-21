import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StandardHeader } from '@/components/layout/StandardHeader';
import { TUTORIALS, TUTORIAL_CATEGORIES, Tutorial, TutorialProgress } from '@/data/tutorials';
import TutorialEngine from '@/components/training/TutorialEngine';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  PlayCircle,
  BarChart3,
  ArrowLeft,
} from 'lucide-react';

const STORAGE_KEY = 'fms_tutorial_progress';

const TrainingMode: React.FC = () => {
  const navigate = useNavigate();
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);
  const [progress, setProgress] = useState<Record<string, TutorialProgress>>({});

  useEffect(() => {
    // Load progress from localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setProgress(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    // ESC to exit tutorial
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedTutorial) {
        handleExitTutorial();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedTutorial]);

  const handleStartTutorial = (tutorial: Tutorial) => {
    setSelectedTutorial(tutorial);
  };

  const handleCompleteTutorial = (tutorialProgress: TutorialProgress) => {
    setProgress((prev) => ({
      ...prev,
      [tutorialProgress.tutorialId]: tutorialProgress,
    }));
    setSelectedTutorial(null);
  };

  const handleExitTutorial = () => {
    setSelectedTutorial(null);
  };

  const getDifficultyColor = (difficulty: Tutorial['difficulty']) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-display-green/20 text-display-green';
      case 'intermediate':
        return 'bg-display-amber/20 text-display-amber';
      case 'advanced':
        return 'bg-red-500/20 text-red-400';
    }
  };

  const getTutorialProgress = (tutorialId: string): TutorialProgress | undefined => {
    return progress[tutorialId];
  };

  if (selectedTutorial) {
    return (
      <TutorialEngine
        tutorial={selectedTutorial}
        onComplete={handleCompleteTutorial}
        onExit={handleExitTutorial}
      />
    );
  }

  // Group tutorials by category
  const groupedTutorials = TUTORIALS.reduce((acc, tutorial) => {
    if (!acc[tutorial.category]) {
      acc[tutorial.category] = [];
    }
    acc[tutorial.category].push(tutorial);
    return acc;
  }, {} as Record<string, Tutorial[]>);

  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header */}
      <StandardHeader
        title="FMS TRAINING CENTER"
        subtitle="A320neo CFM LEAP-1A"
        showClock={true}
        showStatusIndicator={true}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto">
          {/* Top Actions */}
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              onClick={() => navigate('/fms-trainer')}
              className="text-display-cyan hover:text-display-cyan/80"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to A320 Trainer
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate('/exam')}
              className="text-display-cyan hover:text-display-cyan/80 border-cockpit-bezel"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Take Exam
            </Button>
          </div>

          {/* Tutorial Categories */}
          <div className="max-w-7xl mx-auto space-y-8">
            {Object.entries(groupedTutorials).map(([category, tutorials]) => (
              <div key={category}>
                <h2 className="text-2xl font-bold text-display-cyan mb-4 flex items-center gap-2">
                  {TUTORIAL_CATEGORIES[category as keyof typeof TUTORIAL_CATEGORIES]}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tutorials.map((tutorial) => {
                    const tutorialProgress = getTutorialProgress(tutorial.id);
                    const isCompleted = tutorialProgress?.completed || false;
                    const currentStep = tutorialProgress?.currentStep || 0;

                    return (
                      <Card
                        key={tutorial.id}
                        className="bg-cockpit-panel border-2 border-cockpit-bezel p-6 hover:border-display-cyan transition-colors cursor-pointer"
                        onClick={() => handleStartTutorial(tutorial)}
                      >
                        {/* Status Badge */}
                        {isCompleted && (
                          <div className="flex items-center gap-2 text-display-green text-sm mb-3">
                            <CheckCircle2 className="h-4 w-4" />
                            Completed
                          </div>
                        )}

                        {tutorialProgress && !isCompleted && (
                          <div className="flex items-center gap-2 text-display-amber text-sm mb-3">
                            <PlayCircle className="h-4 w-4" />
                            In Progress ({currentStep + 1}/{tutorial.steps.length})
                          </div>
                        )}

                        {/* Title */}
                        <h3 className="text-xl font-bold text-display-white mb-2">
                          {tutorial.title}
                        </h3>

                        {/* Description */}
                        <p className="text-display-white/70 text-sm mb-4">
                          {tutorial.description}
                        </p>

                        {/* Metadata */}
                        <div className="flex items-center gap-2 mb-4">
                          <Badge className={getDifficultyColor(tutorial.difficulty)}>
                            {tutorial.difficulty}
                          </Badge>

                          <div className="flex items-center gap-1 text-display-cyan text-xs">
                            <Clock className="h-3 w-3" />
                            {tutorial.estimatedMinutes} min
                          </div>
                        </div>

                        {/* Progress Bar */}
                        {tutorialProgress && !isCompleted && (
                          <div className="w-full h-2 bg-cockpit-background rounded-full overflow-hidden border border-cockpit-bezel">
                            <div
                              className="h-full bg-display-amber transition-all duration-300"
                              style={{
                                width: `${((currentStep + 1) / tutorial.steps.length) * 100}%`,
                              }}
                            />
                          </div>
                        )}

                        {/* Start Button */}
                        <Button
                          variant="default"
                          className="w-full mt-4 bg-display-cyan text-cockpit-background hover:bg-display-cyan/90"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStartTutorial(tutorial);
                          }}
                        >
                          {isCompleted ? 'Retake Tutorial' : tutorialProgress ? 'Continue' : 'Start Tutorial'}
                        </Button>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingMode;
