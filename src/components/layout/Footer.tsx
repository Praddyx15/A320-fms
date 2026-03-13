import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

interface FooterProps {
  onReset: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReset }) => {
  return (
    <footer className="h-14 border-t bg-cockpit-dark text-white px-6 flex items-center justify-between">
      <div className="text-sm text-gray-300">
        A320neo CFM LEAP-1A FMS Training Simulator
      </div>
      
      <div className="flex gap-2">
        <Button variant="outline" onClick={onReset}>
          Reset Flight
        </Button>
        
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Information</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Airbus A320neo Information</DrawerTitle>
              <DrawerDescription>CFM LEAP-1A Engine</DrawerDescription>
            </DrawerHeader>
            <div className="p-4 space-y-4">
              <div>
                <h3 className="font-medium mb-2">Aircraft Specifications</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Maximum Takeoff Weight: 79,000 kg</li>
                  <li>Maximum Landing Weight: 67,400 kg</li>
                  <li>Maximum Range: 6,300 km</li>
                  <li>Service Ceiling: 39,800 ft</li>
                  <li>Cruise Speed: Mach 0.78 (829 km/h)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Engine Specifications</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Type: CFM International LEAP-1A</li>
                  <li>Thrust: 143.05 kN (32,160 lbf)</li>
                  <li>Fan Diameter: 198 cm (78 in)</li>
                  <li>Bypass Ratio: 11:1</li>
                  <li>Overall Pressure Ratio: 40:1</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">FMS Features</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Flight Planning</li>
                  <li>Performance Calculations</li>
                  <li>Lateral and Vertical Navigation</li>
                  <li>Fuel Management</li>
                  <li>Engine Monitoring</li>
                </ul>
              </div>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </footer>
  );
};
