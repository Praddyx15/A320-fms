
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Toggle } from "../ui/toggle";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useToast } from "../ui/use-toast";

interface EngineConditionCheckProps {
  className?: string;
  onStatusChange?: (engines: boolean[]) => void;
}

const EngineConditionCheck: React.FC<EngineConditionCheckProps> = ({ 
  className,
  onStatusChange 
}) => {
  const { toast } = useToast();
  const [engineStatus, setEngineStatus] = React.useState([true, true]);
  
  const handleToggleEngine = (engineIndex: number) => {
    const newStatus = [...engineStatus];
    newStatus[engineIndex] = !newStatus[engineIndex];
    setEngineStatus(newStatus);
    
    if (onStatusChange) {
      onStatusChange(newStatus);
    }
    
    toast({
      title: `Engine ${engineIndex + 1} ${newStatus[engineIndex] ? 'Online' : 'Offline'}`,
      description: newStatus[engineIndex] 
        ? 'Engine parameters within normal operating range' 
        : 'Engine has been shut down or has failed',
      variant: newStatus[engineIndex] ? 'default' : 'destructive',
    });
  };
  
  return (
    <Card className={`${className} border-blue-800`}>
      <CardHeader className="bg-blue-800 text-white py-2 px-4">
        <CardTitle className="text-sm font-bold">Engine Condition Check</CardTitle>
      </CardHeader>
      <CardContent className="p-3 bg-gray-900">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Engine 1</span>
            <Toggle
              pressed={engineStatus[0]}
              onPressedChange={() => handleToggleEngine(0)}
              className={`w-full ${engineStatus[0] ? 'bg-green-900 hover:bg-green-800' : 'bg-red-900 hover:bg-red-800'}`}
            >
              {engineStatus[0] ? (
                <CheckCircle className="h-4 w-4 mr-1 text-green-400" />
              ) : (
                <XCircle className="h-4 w-4 mr-1 text-red-400" />
              )}
              {engineStatus[0] ? 'OPERATING' : 'SHUTDOWN'}
            </Toggle>
            <div className="mt-2 text-xs flex items-center">
              <span className={engineStatus[0] ? 'text-green-400' : 'text-gray-500'}>
                N1: {engineStatus[0] ? '82.4%' : 'XX.X%'}
              </span>
              <span className="mx-1 text-gray-500">|</span>
              <span className={engineStatus[0] ? 'text-green-400' : 'text-gray-500'}>
                EGT: {engineStatus[0] ? '574°C' : 'XXX°C'}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Engine 2</span>
            <Toggle
              pressed={engineStatus[1]}
              onPressedChange={() => handleToggleEngine(1)}
              className={`w-full ${engineStatus[1] ? 'bg-green-900 hover:bg-green-800' : 'bg-red-900 hover:bg-red-800'}`}
            >
              {engineStatus[1] ? (
                <CheckCircle className="h-4 w-4 mr-1 text-green-400" />
              ) : (
                <XCircle className="h-4 w-4 mr-1 text-red-400" />
              )}
              {engineStatus[1] ? 'OPERATING' : 'SHUTDOWN'}
            </Toggle>
            <div className="mt-2 text-xs flex items-center">
              <span className={engineStatus[1] ? 'text-green-400' : 'text-gray-500'}>
                N1: {engineStatus[1] ? '83.2%' : 'XX.X%'}
              </span>
              <span className="mx-1 text-gray-500">|</span>
              <span className={engineStatus[1] ? 'text-green-400' : 'text-gray-500'}>
                EGT: {engineStatus[1] ? '569°C' : 'XXX°C'}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EngineConditionCheck;
