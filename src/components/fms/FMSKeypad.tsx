
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown } from "lucide-react";

interface FMSKeypadProps {
  onKeyPress: (key: string) => void;
}

const FMSKeypad: React.FC<FMSKeypadProps> = ({ onKeyPress }) => {
  const alphaKeys = [
    ["A", "B", "C", "D", "E"],
    ["F", "G", "H", "I", "J"],
    ["K", "L", "M", "N", "O"],
    ["P", "Q", "R", "S", "T"],
    ["U", "V", "W", "X", "Y"],
    ["Z", "/", "SP", "OVFY", "CLR"],
  ];

  const numericKeys = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["•", "0", "+/-"],
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="flex flex-col gap-1">
        <div className="grid grid-cols-3 gap-1 mb-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="bg-gray-900 text-white border-gray-700 p-1 h-9 flex items-center justify-center"
            onClick={() => onKeyPress("left")}
          >
            <ArrowLeft size={16} />
          </Button>
          <div className="grid grid-rows-2 gap-1">
            <Button 
              variant="outline" 
              size="sm" 
              className="bg-gray-900 text-white border-gray-700 p-1 h-4 flex items-center justify-center"
              onClick={() => onKeyPress("up")}
            >
              <ArrowUp size={14} />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="bg-gray-900 text-white border-gray-700 p-1 h-4 flex items-center justify-center"
              onClick={() => onKeyPress("down")}
            >
              <ArrowDown size={14} />
            </Button>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="bg-gray-900 text-white border-gray-700 p-1 h-9 flex items-center justify-center"
            onClick={() => onKeyPress("right")}
          >
            <ArrowRight size={16} />
          </Button>
        </div>
        
        <div className="grid grid-cols-3 gap-1">
          {numericKeys.map((row, rowIndex) => (
            <React.Fragment key={`num-row-${rowIndex}`}>
              {row.map((key) => (
                <Button
                  key={`num-${key}`}
                  variant="outline"
                  size="sm"
                  className="bg-gray-900 text-white border-gray-700 p-1 h-9"
                  onClick={() => onKeyPress(key)}
                >
                  {key}
                </Button>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-5 gap-1">
        {alphaKeys.map((row, rowIndex) => (
          <React.Fragment key={`alpha-row-${rowIndex}`}>
            {row.map((key) => (
              <Button
                key={`alpha-${key}`}
                variant="outline"
                size="sm"
                className={`bg-gray-900 text-white border-gray-700 p-1 h-7 text-xs ${
                  key === "OVFY" || key === "CLR" ? "text-[10px]" : ""
                }`}
                onClick={() => onKeyPress(key)}
              >
                {key}
              </Button>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default FMSKeypad;
