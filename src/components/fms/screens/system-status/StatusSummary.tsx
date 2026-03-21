
import React from "react";

interface StatusSummaryProps {
  hasWarnings: boolean;
  hasCautions: boolean;
}

const StatusSummary: React.FC<StatusSummaryProps> = ({ 
  hasWarnings,
  hasCautions
}) => {
  return (
    <div className="mt-2 pt-1 text-center border-t border-green-500/30">
      {hasWarnings ? (
        <div className="text-red-500 text-xs animate-pulse">ENGINE PARAMETERS EXCEED LIMITS</div>
      ) : hasCautions ? (
        <div className="text-amber-400 text-xs">ENGINE CAUTION - MONITOR PARAMETERS</div>
      ) : (
        <div className="text-green-400 text-xs">ALL SYSTEMS NOMINAL</div>
      )}
    </div>
  );
};

export default StatusSummary;
