
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const modules = [
  "A320-family-dev",
  "Airliner-main",
  "FMS_Prototype",
  "Flex-Calculator-App",
  "Flex-Calculator-TS-master",
  "Frontend Status",
  "Frontend_usable",
  "GeoFS-alerts-master",
  "Helios-master",
  "KSP_GPWS-master",
  "MCDU_UI",
  "TrackAudio-main",
  "_ANALYSIS_REPORTS",
  "_DOCUMENTATION",
  "aircraft-master",
  "cduhub-main",
  "cj4-mcdu-master",
  "co-atc-main",
  "g3-master",
  "glfw-master",
  "littlenavmap-master",
  "mcdu-master",
  "metar-taf-parser-main",
  "msfs-a320neo-master",
  "pipecat-main",
  "primary-flight-display-main"
];

const ModulesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Integrated Modules</h1>
      <p className="mb-8 text-gray-400">
        Access to all 24+ integrated frontend and backend modules from the legacy FMS system.
        Some modules are source-code only archives, while others are executable prototypes.
      </p>
      
      <ScrollArea className="h-[80vh]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => (
            <Card key={mod} className="hover:bg-slate-900/50 transition-colors">
              <CardHeader>
                <CardTitle className="truncate" title={mod}>{mod}</CardTitle>
                <CardDescription>Integrated Module</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-gray-500">Source: src/integrations/{mod}</p>
                  {mod === "FMS_Prototype" && (
                    <Button onClick={() => navigate("/fms-prototype")} variant="secondary" className="mt-2">
                        Launch Prototype
                    </Button>
                  )}
                  {/* Placeholder for other executable modules */}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default ModulesPage;
