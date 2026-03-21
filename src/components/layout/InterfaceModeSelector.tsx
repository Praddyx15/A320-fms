import React from 'react';
import {
  Monitor,
  Maximize2,
  Gauge,
  Box,
  Grid3x3,
  SplitSquareHorizontal,
  Layout
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFMSStore, InterfaceMode } from '@/state/store';
import { useNavigate } from 'react-router-dom';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const modeConfig = [
  { id: 'full' as InterfaceMode, label: 'Full Cockpit', icon: Monitor, route: '/fms-trainer', shortcut: 'F1' },
  { id: 'mcdu-focus' as InterfaceMode, label: 'MCDU Focus', icon: Maximize2, route: '/fms-trainer/mcdu-focus', shortcut: 'F2' },
  { id: 'instruments' as InterfaceMode, label: 'Instruments', icon: Gauge, route: '/fms-trainer/instruments', shortcut: 'F3' },
  { id: 'pedestal' as InterfaceMode, label: 'Pedestal', icon: Box, route: '/fms-trainer/pedestal', shortcut: 'F4' },
  { id: 'overhead' as InterfaceMode, label: 'Overhead Panel', icon: Grid3x3, route: '/fms-trainer/overhead', shortcut: 'F5' },
  { id: 'split' as InterfaceMode, label: 'Split View', icon: SplitSquareHorizontal, route: '/fms-trainer/split', shortcut: 'F6' },
  { id: 'custom' as InterfaceMode, label: 'Custom Layout', icon: Layout, route: '/fms-trainer/custom', shortcut: 'F7' },
];

export const InterfaceModeSelector: React.FC = () => {
  const { layoutState, setInterfaceMode } = useFMSStore();
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  const handleModeChange = (mode: InterfaceMode) => {
    const config = modeConfig.find(m => m.id === mode);
    if (config) {
      setIsTransitioning(true);
      setInterfaceMode(mode);

      // Smooth transition
      setTimeout(() => {
        navigate(config.route);
        setTimeout(() => setIsTransitioning(false), 200);
      }, 150);
    }
  };

  React.useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        document.querySelector('[role="combobox"]')?.dispatchEvent(new MouseEvent('click'));
      }

      // F1-F7 shortcuts
      const fKeyMap: { [key: string]: InterfaceMode } = {
        'F1': 'full',
        'F2': 'mcdu-focus',
        'F3': 'instruments',
        'F4': 'pedestal',
        'F5': 'overhead',
        'F6': 'split',
        'F7': 'custom',
      };

      if (fKeyMap[e.key]) {
        e.preventDefault();
        handleModeChange(fKeyMap[e.key]);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const currentConfig = modeConfig.find(m => m.id === layoutState.currentMode);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Select value={layoutState.currentMode} onValueChange={handleModeChange}>
          <SelectTrigger
            className="w-[200px] bg-cockpit-panel border-cockpit-bezel text-display-white font-fms-display"
            aria-label="Interface mode selector"
          >
            <SelectValue>
              {currentConfig && (
                <div className="flex items-center gap-2">
                  <currentConfig.icon className="h-4 w-4" />
                  <span>{currentConfig.label}</span>
                </div>
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="bg-cockpit-panel border-cockpit-bezel">
            {modeConfig.map((mode) => (
              <SelectItem
                key={mode.id}
                value={mode.id}
                className="text-display-white hover:bg-cockpit-bezel focus:bg-cockpit-bezel cursor-pointer"
              >
                <div className="flex items-center justify-between w-full gap-4">
                  <div className="flex items-center gap-2">
                    <mode.icon className="h-4 w-4" />
                    <span>{mode.label}</span>
                  </div>
                  <kbd className="text-xs text-display-cyan">{mode.shortcut}</kbd>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="bg-cockpit-panel border-cockpit-bezel text-display-white">
        <div className="text-xs space-y-1">
          <p>Press <kbd className="text-display-cyan">Ctrl+M</kbd> to open</p>
          <p>Press <kbd className="text-display-cyan">F1-F7</kbd> to switch modes</p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
