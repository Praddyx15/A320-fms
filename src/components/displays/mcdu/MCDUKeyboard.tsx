import React from "react";
import { Button } from "@/components/ui/button";

interface MCDUKeyboardProps {
  onKeyPress: (key: string) => void;
}

const MCDUKeyboard: React.FC<MCDUKeyboardProps> = ({ onKeyPress }) => {
  const alphaKeys = [
    ['A', 'B', 'C', 'D', 'E'],
    ['F', 'G', 'H', 'I', 'J'],
    ['K', 'L', 'M', 'N', 'O'],
    ['P', 'Q', 'R', 'S', 'T'],
    ['U', 'V', 'W', 'X', 'Y', 'Z']
  ];

  const numericKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  
  const specialKeys = [
    { label: 'SP', value: ' ' },
    { label: 'OVFY', value: 'OVFY' },
    { label: 'CLR', value: 'CLR' },
    { label: '/', value: '/' },
    { label: '.', value: '.' },
  ];

  return (
    <div className="bg-cockpit-dark p-3 rounded-lg border border-display-green/20">
      {/* Alpha Keys */}
      <div className="mb-2">
        {alphaKeys.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1 mb-1 justify-center">
            {row.map((key) => (
              <Button
                key={key}
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0 text-xs font-mono bg-cockpit-primary/80 text-white border-display-green/30 hover:bg-display-green/20 hover:text-display-green transition-all"
                onClick={() => onKeyPress(key)}
              >
                {key}
              </Button>
            ))}
          </div>
        ))}
      </div>

      {/* Numeric Keys */}
      <div className="flex gap-1 mb-2 justify-center flex-wrap max-w-[250px] mx-auto">
        {numericKeys.map((key) => (
          <Button
            key={key}
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0 text-xs font-mono bg-cockpit-primary/80 text-white border-display-green/30 hover:bg-display-green/20 hover:text-display-green transition-all"
            onClick={() => onKeyPress(key)}
          >
            {key}
          </Button>
        ))}
      </div>

      {/* Special Keys */}
      <div className="flex gap-1 justify-center flex-wrap">
        {specialKeys.map((key) => (
          <Button
            key={key.value}
            variant="outline"
            size="sm"
            className="h-8 px-2 text-xs font-mono bg-amber-900/80 text-white border-amber-500/30 hover:bg-amber-500/20 hover:text-amber-300 transition-all"
            onClick={() => onKeyPress(key.value)}
          >
            {key.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default MCDUKeyboard;
