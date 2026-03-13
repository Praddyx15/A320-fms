
import React from "react";
import { Button } from "@/components/ui/button";

interface FMSControlPanelProps {
  onPageChange: (page: string) => void;
  currentPage: string;
}

const FMSControlPanel: React.FC<FMSControlPanelProps> = ({ 
  onPageChange,
  currentPage
}) => {
  const pages = [
    { id: "dir", label: "DIR" },
    { id: "prog", label: "PROG" },
    { id: "perf", label: "PERF" },
    { id: "init", label: "INIT" },
    { id: "data", label: "DATA" },
    { id: "blank", label: "" },
    { id: "fplan", label: "F-PLN" },
    { id: "rad_nav", label: "RAD NAV" },
    { id: "fuel_pred", label: "FUEL PRED" },
    { id: "sec_fplan", label: "SEC F-PLN" },
    { id: "atc_comm", label: "ATC COMM" },
    { id: "mcdu_menu", label: "MCDU MENU" },
    { id: "airport", label: "AIR PORT" },
  ];

  return (
    <div className="grid grid-cols-6 gap-1">
      {pages.map((page) => (
        <Button
          key={page.id}
          variant={page.id === "" ? "ghost" : "outline"}
          size="sm"
          className={`${
            currentPage === page.id 
              ? "bg-blue-900 text-black border-blue-500" 
              : "bg-gray-900 text-black border-gray-700 hover:bg-gray-800"
          } p-1 h-8 text-xs font-mono ${page.id === "" ? "opacity-0" : ""}`}
          onClick={() => onPageChange(page.id)}
          disabled={page.id === ""}
        >
          {page.label}
        </Button>
      ))}
    </div>
  );
};

export default FMSControlPanel;
