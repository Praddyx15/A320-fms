
import React from "react";
import { Button } from "@/components/ui/button";

interface LSKPanelProps {
  onKeyPress: (key: string) => void;
}

const LSKPanel: React.FC<LSKPanelProps> = ({ onKeyPress }) => {
  // LSK = Line Select Keys on both sides of the MCDU
  return (
    <div className="flex justify-between">
      {/* Left side LSKs */}
      <div className="flex flex-col gap-2">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <Button
            key={`L${num}`}
            variant="outline"
            size="sm"
            className="bg-gray-900 text-white border-gray-700 p-1 h-7 w-6 text-xs"
            onClick={() => onKeyPress(`L${num}`)}
          >
            L{num}
          </Button>
        ))}
      </div>
      
      {/* Right side LSKs */}
      <div className="flex flex-col gap-2">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <Button
            key={`R${num}`}
            variant="outline"
            size="sm"
            className="bg-gray-900 text-white border-gray-700 p-1 h-7 w-6 text-xs"
            onClick={() => onKeyPress(`R${num}`)}
          >
            R{num}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default LSKPanel;
