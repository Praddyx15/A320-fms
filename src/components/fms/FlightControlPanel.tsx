
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

interface FlightControlPanelProps {
  className?: string;
  onControlsChange?: (type: 'pitch' | 'roll' | 'yaw', value: number) => void;
}

const FlightControlPanel: React.FC<FlightControlPanelProps> = ({ 
  className,
  onControlsChange 
}) => {
  const [pitch, setPitch] = useState(0); // -100 to 100 (forward/backward)
  const [roll, setRoll] = useState(0);   // -100 to 100 (left/right)
  const [yaw, setYaw] = useState(0);     // -100 to 100 (left/right)
  const [isDragging, setIsDragging] = useState(false);
  const [isYawDragging, setIsYawDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [yokePosition, setYokePosition] = useState({ x: 0, y: 0 });
  
  // Monitor pointer events for touch devices
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;
        
        // Calculate new values based on drag distance
        // Limit drag distance
        const maxDistance = 70; // max pixels 
        
        const newX = Math.max(-maxDistance, Math.min(maxDistance, deltaX));
        const newY = Math.max(-maxDistance, Math.min(maxDistance, deltaY));
        
        // Update position
        setYokePosition({ x: newX, y: newY });
        
        // Convert to -100 to 100 range
        const newRoll = Math.round((newX / maxDistance) * 100);
        const newPitch = Math.round((newY / maxDistance) * 100);
        
        // Update values
        setRoll(newRoll);
        setPitch(newPitch);
        
        // Notify parent component
        if (onControlsChange) {
          onControlsChange('roll', newRoll);
          onControlsChange('pitch', newPitch);
        }
      }
      
      if (isYawDragging) {
        const deltaX = e.clientX - dragStart.x;
        
        // Calculate new yaw value based on drag distance
        const maxDistance = 50;
        const newYaw = Math.max(-100, Math.min(100, Math.round((deltaX / maxDistance) * 100)));
        
        setYaw(newYaw);
        
        // Notify parent component
        if (onControlsChange) {
          onControlsChange('yaw', newYaw);
        }
      }
    };
    
    const handlePointerUp = () => {
      if (isDragging || isYawDragging) {
        // Reset position (auto-center)
        setYokePosition({ x: 0, y: 0 });
        setRoll(0);
        setPitch(0);
        setYaw(0);
        setIsDragging(false);
        setIsYawDragging(false);
        
        // Notify parent component
        if (onControlsChange) {
          onControlsChange('roll', 0);
          onControlsChange('pitch', 0);
          onControlsChange('yaw', 0);
        }
      }
    };
    
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, isYawDragging, dragStart, onControlsChange]);
  
  // Start dragging yoke
  const handleYokeMouseDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };
  
  // Start dragging rudder pedals
  const handleRudderMouseDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsYawDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };
  
  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex flex-col gap-6">
        <h3 className="text-white text-sm font-semibold mb-2">Flight Controls</h3>
        
        {/* Yoke Control */}
        <div className="flex flex-col items-center">
          <div className="text-white text-xs mb-4">Control Column (Yoke)</div>
          
          <div className="relative h-48 w-48 bg-gray-800 rounded-full border border-gray-600">
            {/* Center reference */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full"></div>
            
            {/* Movement indicators */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-gray-400">
              <ArrowUp className="w-4 h-4" />
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-400">
              <ArrowDown className="w-4 h-4" />
            </div>
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              <ArrowRight className="w-4 h-4" />
            </div>
            
            {/* Yoke handle */}
            <div 
              className="absolute top-1/2 left-1/2 w-24 h-24 bg-gray-700 rounded-full border-4 border-gray-600 cursor-grab"
              style={{ 
                transform: `translate(calc(-50% + ${yokePosition.x}px), calc(-50% + ${yokePosition.y}px))`,
                transition: isDragging ? 'none' : 'transform 0.3s ease-out'
              }}
              onPointerDown={handleYokeMouseDown}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-gray-600 rounded-full"></div>
            </div>
          </div>
          
          <div className="mt-2 grid grid-cols-2 gap-8 text-center">
            <div className="text-[10px] text-cyan-400">
              Pitch: {pitch}%
            </div>
            <div className="text-[10px] text-cyan-400">
              Roll: {roll}%
            </div>
          </div>
        </div>
        
        {/* Rudder Pedals */}
        <div className="flex flex-col items-center pt-4 border-t border-gray-700">
          <div className="text-white text-xs mb-4">Rudder Pedals</div>
          
          <div 
            className="relative h-16 w-full bg-gray-800 rounded-lg border border-gray-600"
            onPointerDown={handleRudderMouseDown}
          >
            {/* Center line */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gray-600"></div>
            
            {/* Left pedal */}
            <div 
              className="absolute top-1/2 transform -translate-y-1/2 h-10 w-20 bg-gray-700 rounded-md border border-gray-600 cursor-grab"
              style={{ 
                left: `calc(25% - 40px + ${yaw < 0 ? yaw/2 : 0}px)`,
                transform: `translateY(-50%) translateX(${yaw < 0 ? -yaw : 0}px)`,
                transition: isYawDragging ? 'none' : 'transform 0.3s ease-out, left 0.3s ease-out'
              }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-2 bg-gray-500 rounded-full"></div>
            </div>
            
            {/* Right pedal */}
            <div 
              className="absolute top-1/2 transform -translate-y-1/2 h-10 w-20 bg-gray-700 rounded-md border border-gray-600 cursor-grab"
              style={{ 
                right: `calc(25% - 40px + ${yaw > 0 ? yaw/2 : 0}px)`,
                transform: `translateY(-50%) translateX(${yaw > 0 ? yaw : 0}px)`,
                transition: isYawDragging ? 'none' : 'transform 0.3s ease-out, right 0.3s ease-out'
              }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-2 bg-gray-500 rounded-full"></div>
            </div>
          </div>
          
          <div className="mt-2 text-[10px] text-cyan-400">
            Yaw: {yaw}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightControlPanel;
