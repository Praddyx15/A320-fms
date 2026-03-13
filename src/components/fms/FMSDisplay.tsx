
import React from "react";
import { cn } from "@/lib/utils";

interface FMSDisplayProps {
  className?: string;
  children: React.ReactNode;
}

const FMSDisplay: React.FC<FMSDisplayProps> = ({ className, children }) => {
  return (
    <div className="relative">
      {/* Display frame */}
      <div className="absolute inset-0 border-4 border-gray-700 rounded-sm z-10 pointer-events-none" />
      
      {/* Screen bezel */}
      <div className="absolute inset-0 border border-gray-600 rounded-sm overflow-hidden shadow-md">
        {/* Screen scan lines effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/10 to-gray-900/20 mix-blend-overlay z-20 pointer-events-none" />
      </div>
      
      {/* Actual display content */}
      <div 
        className={cn(
          "bg-black text-green-500 font-mono border-2 border-gray-700 p-2 rounded-sm shadow-inner relative",
          className
        )}
      >
        {/* Dark glow effect */}
        <div className="absolute inset-0 bg-green-600/5 mix-blend-overlay pointer-events-none" />
        
        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default FMSDisplay;
