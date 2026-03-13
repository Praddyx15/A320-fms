import React from 'react';
import { Plane } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-18 bg-cockpit-primary text-white px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Plane className="w-6 h-6" />
        <div>
          <h1 className="text-2xl font-bold">Airbus A320neo FMS Trainer</h1>
          <p className="text-sm text-blue-100">Flight Management System Training Application</p>
        </div>
      </div>
    </header>
  );
};
