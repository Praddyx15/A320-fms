import React from "react";
import { Button } from "@/components/ui/button";

interface MCDULineKeyProps {
  side: "L" | "R";
  number: 1 | 2 | 3 | 4 | 5 | 6;
  onClick: () => void;
  active?: boolean;
}

const MCDULineKey: React.FC<MCDULineKeyProps> = ({ side, number, onClick, active }) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={`h-6 w-8 p-0 text-[10px] font-mono transition-all
        ${active 
          ? 'bg-display-green/20 text-display-green border border-display-green/50' 
          : 'bg-cockpit-dark/80 text-display-green/60 border border-display-green/20 hover:bg-display-green/10'
        }`}
      onClick={onClick}
      aria-label={`Line select key ${side}${number}`}
    >
      {side}{number}
    </Button>
  );
};

export default MCDULineKey;
