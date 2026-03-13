import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useStore, TelemetrySnapshot } from "@/state/store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Brain, TrendingUp, AlertCircle, CheckCircle2, Award
} from "lucide-react";

interface AICoachProps {
  className?: string;
}

interface CoachingResult {
  overallScore: number;
  energyManagement: { score: number; feedback: string };
  approachStability: { score: number; feedback: string };
  checklistCompliance: { score: number; feedback: string };
  fuelManagement: { score: number; feedback: string };
  feedback: string[];
}

const AICoach: React.FC<AICoachProps> = ({ className }) => {
  const { replayBuffer, flightData } = useStore();
  const [result, setResult] = useState<CoachingResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzePerformance = () => {
    setIsAnalyzing(true);
    
    // Simulate brief analysis delay
    setTimeout(() => {
      const analysis = generateCoachingReport(replayBuffer, flightData);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 1000);
  };

  const generateCoachingReport = (
    telemetry: TelemetrySnapshot[],
    flightData: any
  ): CoachingResult => {
    if (telemetry.length === 0) {
      return {
        overallScore: 0,
        energyManagement: { score: 0, feedback: "No telemetry data available" },
        approachStability: { score: 0, feedback: "No telemetry data available" },
        checklistCompliance: { score: 0, feedback: "No telemetry data available" },
        fuelManagement: { score: 0, feedback: "No telemetry data available" },
        feedback: ["Record a flight session to receive coaching feedback"],
      };
    }

    // Energy Management Score (0-30)
    const climbData = telemetry.filter((t) => t.phase === "climb");
    const cruiseData = telemetry.filter((t) => t.phase === "cruise");
    
    let energyScore = 30;
    let energyFeedback = "Excellent energy management throughout flight phases.";
    
    if (climbData.length > 0) {
      const avgClimbSpeed = climbData.reduce((sum, t) => sum + t.ias, 0) / climbData.length;
      const targetClimbSpeed = 250;
      const climbDeviation = Math.abs(avgClimbSpeed - targetClimbSpeed);
      
      if (climbDeviation > 30) {
        energyScore -= 15;
        energyFeedback = `Climb speed deviation of ${climbDeviation.toFixed(0)} kts from target. Maintain 250 kts during climb.`;
      } else if (climbDeviation > 15) {
        energyScore -= 8;
        energyFeedback = `Minor climb speed variations. Target 250 kts for optimal climb performance.`;
      }
    }
    
    if (cruiseData.length > 0) {
      const avgCruiseSpeed = cruiseData.reduce((sum, t) => sum + t.ias, 0) / cruiseData.length;
      const targetCruiseSpeed = flightData.cruiseAltitude > 25000 ? 280 : 270;
      const cruiseDeviation = Math.abs(avgCruiseSpeed - targetCruiseSpeed);
      
      if (cruiseDeviation > 20) {
        energyScore -= 10;
        energyFeedback += ` Cruise speed ${cruiseDeviation.toFixed(0)} kts off target.`;
      }
    }

    // Approach Stability Score (0-35)
    const approachData = telemetry.filter((t) => t.phase === "approach");
    let approachScore = 35;
    let approachFeedback = "Stable approach with minimal deviations.";
    
    if (approachData.length > 0) {
      // Check altitude stability
      const altitudeVariance = Math.max(...approachData.map((t) => t.altitude)) - 
                               Math.min(...approachData.map((t) => t.altitude));
      
      if (altitudeVariance > 500) {
        approachScore -= 20;
        approachFeedback = "Significant altitude deviations on approach. Maintain stable descent rate.";
      } else if (altitudeVariance > 200) {
        approachScore -= 10;
        approachFeedback = "Minor altitude variations. Work on maintaining constant glideslope.";
      }
      
      // Check speed stability
      const speedVariance = Math.max(...approachData.map((t) => t.ias)) - 
                            Math.min(...approachData.map((t) => t.ias));
      
      if (speedVariance > 30) {
        approachScore -= 15;
        approachFeedback += " Speed fluctuations exceeded limits.";
      }
    } else {
      approachScore = 20;
      approachFeedback = "Limited approach data. Complete full approach for better assessment.";
    }

    // Checklist Compliance Score (0-15)
    let checklistScore = 15;
    let checklistFeedback = "Proper preflight and performance data entered.";
    
    if (!flightData.costIndex || flightData.costIndex === 0) {
      checklistScore -= 5;
      checklistFeedback = "Cost index not configured. Set appropriate CI for flight optimization.";
    }
    
    if (!flightData.alternate || flightData.alternate.length === 0) {
      checklistScore -= 5;
      checklistFeedback += " No alternate airport specified.";
    }

    // Fuel Management Score (0-20)
    const finalTelemetry = telemetry[telemetry.length - 1];
    const initialFuel = flightData.tripFuel;
    const predictedRemaining = flightData.reserve + flightData.finalReserve;
    
    let fuelScore = 20;
    let fuelFeedback = "Fuel planning and management within acceptable limits.";
    
    if (finalTelemetry && finalTelemetry.fuelRemaining) {
      const fuelDifference = Math.abs(finalTelemetry.fuelRemaining - predictedRemaining);
      const fuelDiffPercent = (fuelDifference / initialFuel) * 100;
      
      if (fuelDiffPercent > 15) {
        fuelScore -= 12;
        fuelFeedback = `Actual fuel remaining differs by ${fuelDiffPercent.toFixed(1)}% from prediction. Review fuel planning.`;
      } else if (fuelDiffPercent > 8) {
        fuelScore -= 6;
        fuelFeedback = "Minor fuel prediction variance. Refine cruise performance assumptions.";
      }
    }

    const overallScore = energyScore + approachScore + checklistScore + fuelScore;

    // Generate summary feedback bullets
    const feedback: string[] = [];
    
    if (overallScore >= 90) {
      feedback.push("Outstanding performance. All flight parameters managed professionally.");
    } else if (overallScore >= 75) {
      feedback.push("Good overall performance with minor areas for improvement.");
    } else if (overallScore >= 60) {
      feedback.push("Acceptable performance. Focus on consistency in key phases.");
    } else {
      feedback.push("Several areas need attention. Review procedures and practice key phases.");
    }

    if (energyScore < 25) {
      feedback.push("Speed management needs improvement. Review target speeds for each phase.");
    }
    
    if (approachScore < 28) {
      feedback.push("Approach stabilization requires work. Practice maintaining constant descent and speed.");
    }
    
    if (fuelScore < 16) {
      feedback.push("Refine fuel planning and monitoring throughout flight.");
    }

    return {
      overallScore,
      energyManagement: { score: energyScore, feedback: energyFeedback },
      approachStability: { score: approachScore, feedback: approachFeedback },
      checklistCompliance: { score: checklistScore, feedback: checklistFeedback },
      fuelManagement: { score: fuelScore, feedback: fuelFeedback },
      feedback,
    };
  };

  const getScoreColor = (score: number, max: number) => {
    const percentage = (score / max) * 100;
    if (percentage >= 90) return "text-green-400";
    if (percentage >= 75) return "text-cyan-400";
    if (percentage >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getOverallGrade = (score: number) => {
    if (score >= 95) return { grade: "A+", color: "text-green-400" };
    if (score >= 90) return { grade: "A", color: "text-green-400" };
    if (score >= 85) return { grade: "A-", color: "text-green-500" };
    if (score >= 80) return { grade: "B+", color: "text-cyan-400" };
    if (score >= 75) return { grade: "B", color: "text-cyan-500" };
    if (score >= 70) return { grade: "B-", color: "text-yellow-400" };
    if (score >= 65) return { grade: "C+", color: "text-yellow-500" };
    if (score >= 60) return { grade: "C", color: "text-orange-400" };
    return { grade: "D", color: "text-red-400" };
  };

  return (
    <div className={cn("bg-cockpit-panel border-2 border-cockpit-border p-4 rounded-lg", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-400" />
          AI Flight Coach
        </h3>
        <Button
          onClick={analyzePerformance}
          disabled={isAnalyzing || replayBuffer.length === 0}
          className="bg-purple-700 hover:bg-purple-600"
        >
          {isAnalyzing ? "Analyzing..." : "Analyze Flight"}
        </Button>
      </div>

      {replayBuffer.length === 0 && !result && (
        <div className="text-center text-gray-400 text-sm py-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Record telemetry data during flight to receive coaching feedback.</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          {/* Overall Score */}
          <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-500/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-gray-300 text-sm mb-1">Overall Performance</div>
                <div className={cn("text-5xl font-bold", getScoreColor(result.overallScore, 100))}>
                  {result.overallScore}
                  <span className="text-2xl text-gray-400">/100</span>
                </div>
              </div>
              <div className="text-center">
                <Award className={cn("w-16 h-16 mb-2", getOverallGrade(result.overallScore).color)} />
                <div className={cn("text-3xl font-bold", getOverallGrade(result.overallScore).color)}>
                  {getOverallGrade(result.overallScore).grade}
                </div>
              </div>
            </div>
          </Card>

          {/* Detailed Scores */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-gray-800/50 border-gray-700 p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <div className="text-xs text-gray-400">Energy Management</div>
              </div>
              <div className={cn("text-2xl font-bold", getScoreColor(result.energyManagement.score, 30))}>
                {result.energyManagement.score}/30
              </div>
              <div className="text-xs text-gray-400 mt-2">{result.energyManagement.feedback}</div>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <div className="text-xs text-gray-400">Approach Stability</div>
              </div>
              <div className={cn("text-2xl font-bold", getScoreColor(result.approachStability.score, 35))}>
                {result.approachStability.score}/35
              </div>
              <div className="text-xs text-gray-400 mt-2">{result.approachStability.feedback}</div>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <div className="text-xs text-gray-400">Checklist Compliance</div>
              </div>
              <div className={cn("text-2xl font-bold", getScoreColor(result.checklistCompliance.score, 15))}>
                {result.checklistCompliance.score}/15
              </div>
              <div className="text-xs text-gray-400 mt-2">{result.checklistCompliance.feedback}</div>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <div className="text-xs text-gray-400">Fuel Management</div>
              </div>
              <div className={cn("text-2xl font-bold", getScoreColor(result.fuelManagement.score, 20))}>
                {result.fuelManagement.score}/20
              </div>
              <div className="text-xs text-gray-400 mt-2">{result.fuelManagement.feedback}</div>
            </Card>
          </div>

          {/* Feedback Bullets */}
          <Card className="bg-gray-800/50 border-gray-700 p-4">
            <div className="text-sm font-semibold text-purple-400 mb-3">Key Takeaways</div>
            <div className="space-y-2">
              {result.feedback.map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                  <div className="text-sm text-gray-300">{item}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AICoach;
