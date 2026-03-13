import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/state/store";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { 
  Play, Pause, SkipBack, SkipForward, BarChart3
} from "lucide-react";

interface AnalyticsDashboardProps {
  className?: string;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ className }) => {
  const { replayBuffer } = useStore();
  const [replayPosition, setReplayPosition] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const handleReplay = () => {
    if (!isPlaying && replayBuffer.length > 0) {
      setIsPlaying(true);
      
      const interval = setInterval(() => {
        setReplayPosition((pos) => {
          const nextPos = pos + 1;
          if (nextPos >= replayBuffer.length) {
            setIsPlaying(false);
            clearInterval(interval);
            return 0;
          }
          return nextPos;
        });
      }, 100 / playbackSpeed);
      
      return () => clearInterval(interval);
    } else {
      setIsPlaying(false);
    }
  };

  // Prepare chart data
  const chartData = replayBuffer.map((snapshot, index) => ({
    index,
    time: (snapshot.timestamp / 1000 / 60).toFixed(1), // minutes
    altitude: Math.round(snapshot.altitude),
    ias: Math.round(snapshot.ias),
    fuel: Math.round(snapshot.fuelRemaining || 0),
    thrust: Math.round((snapshot.engine1Thrust + snapshot.engine2Thrust) / 2),
    vsi: Math.round(snapshot.vsi),
  }));

  return (
    <div className={cn("bg-cockpit-panel border-2 border-cockpit-border p-4 rounded-lg", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          Flight Analytics
        </h3>
        <div className="flex items-center gap-2">
          <Label className="text-gray-400 text-xs">Speed:</Label>
          <div className="flex gap-1">
            {[0.5, 1, 2].map((speed) => (
              <Button
                key={speed}
                size="sm"
                variant={playbackSpeed === speed ? "default" : "outline"}
                onClick={() => setPlaybackSpeed(speed)}
                className="h-7 px-2 text-xs"
              >
                {speed}x
              </Button>
            ))}
          </div>
        </div>
      </div>

      {replayBuffer.length === 0 ? (
        <div className="text-center text-gray-400 text-sm py-8">
          No telemetry data recorded yet
        </div>
      ) : (
        <div className="space-y-4">
          {/* Replay Controls */}
          <div className="bg-gray-800 border border-gray-700 rounded p-3">
            <div className="flex items-center gap-3 mb-3">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setReplayPosition(0)}
                disabled={isPlaying}
              >
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={handleReplay}
                className={isPlaying ? "bg-amber-700" : "bg-green-700"}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 mr-1" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-1" />
                    Replay
                  </>
                )}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setReplayPosition(replayBuffer.length - 1)}
                disabled={isPlaying}
              >
                <SkipForward className="w-4 h-4" />
              </Button>
              <div className="flex-1">
                <Slider
                  min={0}
                  max={replayBuffer.length - 1}
                  step={1}
                  value={[replayPosition]}
                  onValueChange={(value) => !isPlaying && setReplayPosition(value[0])}
                  disabled={isPlaying}
                />
              </div>
              <div className="text-xs text-gray-400 min-w-20 text-right">
                {replayPosition + 1} / {replayBuffer.length}
              </div>
            </div>

            {/* Current State Display */}
            {replayBuffer[replayPosition] && (
              <div className="grid grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-gray-500">Phase</div>
                  <div className="text-cyan-400 font-mono">
                    {replayBuffer[replayPosition].phase.toUpperCase()}
                  </div>
                </div>
                <div>
                  <div className="text-gray-500">Altitude</div>
                  <div className="text-cyan-400 font-mono">
                    {Math.round(replayBuffer[replayPosition].altitude)} FT
                  </div>
                </div>
                <div>
                  <div className="text-gray-500">Speed</div>
                  <div className="text-cyan-400 font-mono">
                    {Math.round(replayBuffer[replayPosition].ias)} KTS
                  </div>
                </div>
                <div>
                  <div className="text-gray-500">V/S</div>
                  <div className="text-cyan-400 font-mono">
                    {Math.round(replayBuffer[replayPosition].vsi)} FPM
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Altitude & Speed Chart */}
          <div className="bg-gray-800 border border-gray-700 rounded p-3">
            <div className="text-sm text-gray-400 mb-2">Altitude & Speed</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Time (min)', position: 'insideBottom', offset: -5, fontSize: 10 }}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="#22D3EE" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Altitude (ft)', angle: -90, position: 'insideLeft', fontSize: 10 }}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke="#F59E0B" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Speed (kts)', angle: 90, position: 'insideRight', fontSize: 10 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="altitude" 
                  stroke="#22D3EE" 
                  dot={false}
                  strokeWidth={2}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="ias" 
                  stroke="#F59E0B" 
                  dot={false}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Fuel & Thrust Chart */}
          <div className="bg-gray-800 border border-gray-700 rounded p-3">
            <div className="text-sm text-gray-400 mb-2">Fuel & Thrust</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Time (min)', position: 'insideBottom', offset: -5, fontSize: 10 }}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="#10B981" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Fuel (kg)', angle: -90, position: 'insideLeft', fontSize: 10 }}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke="#8B5CF6" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Thrust (%)', angle: 90, position: 'insideRight', fontSize: 10 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="fuel" 
                  stroke="#10B981" 
                  dot={false}
                  strokeWidth={2}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="thrust" 
                  stroke="#8B5CF6" 
                  dot={false}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Vertical Speed Chart */}
          <div className="bg-gray-800 border border-gray-700 rounded p-3">
            <div className="text-sm text-gray-400 mb-2">Vertical Speed</div>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'Time (min)', position: 'insideBottom', offset: -5, fontSize: 10 }}
                />
                <YAxis 
                  stroke="#EC4899" 
                  tick={{ fontSize: 10 }}
                  label={{ value: 'V/S (fpm)', angle: -90, position: 'insideLeft', fontSize: 10 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="vsi" 
                  stroke="#EC4899" 
                  dot={false}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsDashboard;
