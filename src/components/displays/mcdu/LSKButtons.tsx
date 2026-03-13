import React from 'react';
import '@/styles/mcdu.css';

interface LSKButtonProps {
  side: 'L' | 'R';
  number: 1 | 2 | 3 | 4 | 5 | 6;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}

/**
 * LSKButton - Line Select Key button (L1-L6, R1-R6)
 */
const LSKButton: React.FC<LSKButtonProps> = ({ 
  side, 
  number, 
  onClick, 
  active = false,
  disabled = false 
}) => {
  const buttonId = `mcdu-lsk-${side.toLowerCase()}${number}`;
  
  return (
    <button
      id={buttonId}
      className={`mcdu-lsk ${active ? 'active' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Line Select Key ${side}${number}`}
      tabIndex={0}
    >
      {side}{number}
    </button>
  );
};

interface LSKButtonsProps {
  side: 'L' | 'R';
  onLSKPress: (side: 'L' | 'R', number: 1 | 2 | 3 | 4 | 5 | 6) => void;
  activeButton?: number | null;
}

/**
 * LSKButtons - Column of 6 Line Select Keys
 * Positioned close to MCDU screen for aviation-grade accuracy
 */
const LSKButtons: React.FC<LSKButtonsProps> = ({ side, onLSKPress, activeButton }) => {
  return (
    <div className="flex flex-col gap-[18px] justify-start pt-3">
      {([1, 2, 3, 4, 5, 6] as const).map((num) => (
        <LSKButton
          key={`${side}${num}`}
          side={side}
          number={num}
          onClick={() => onLSKPress(side, num)}
          active={activeButton === num}
        />
      ))}
    </div>
  );
};

export { LSKButton, LSKButtons };
export default LSKButtons;
