import React from 'react';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
}

/**
 * MCDU Keyboard - Alphanumeric and function keys
 * Layout matches A320 MCDU standard with enhanced styling
 */
const Keyboard: React.FC<KeyboardProps> = ({ onKeyPress }) => {
  const MCDUButton = ({ label, onClick, className = "", style }: { label: React.ReactNode; onClick: () => void; className?: string; style?: React.CSSProperties }) => (
    <button
      onClick={onClick}
      className={`font-bold text-white rounded transition-all hover:brightness-125 active:brightness-90 ${className}`}
      style={{
        background: 'linear-gradient(145deg, #2a3f3f, #1a2f2f)',
        boxShadow: '3px 3px 6px #0a1a1a, -3px -3px 6px #3a4f4f',
        border: '1px solid #1a3a3a',
        ...style
      }}
    >
      {label}
    </button>
  );

  const AlphaButton = ({ letter, onClick, boxed = false }: { letter: string; onClick: (key: string) => void; boxed?: boolean }) => (
    <button
      onClick={() => onClick(letter)}
      className="font-bold text-white rounded transition-all hover:brightness-125 active:brightness-90 flex items-center justify-center"
      style={{
        background: 'linear-gradient(145deg, #2a3543, #1a2533)',
        boxShadow: '2px 2px 4px #0a1520, -2px -2px 4px #3a4553',
        border: boxed ? '2px solid #22c55e' : '1px solid #1a2a3a',
        fontSize: '14px',
        height: '44px',
        minWidth: '44px',
        padding: '8px'
      }}
    >
      {letter}
    </button>
  );

  const NumButton = ({ number, onClick }: { number: string; onClick: (key: string) => void }) => (
    <button
      onClick={() => onClick(number)}
      className="font-bold text-white rounded-full transition-all hover:brightness-125 active:brightness-90 flex items-center justify-center"
      style={{
        background: 'linear-gradient(145deg, #1a2533, #0a1523)',
        boxShadow: '2px 2px 4px #0a0f15, -2px -2px 4px #2a3543',
        border: '1px solid #1a2533',
        fontSize: '16px',
        width: '44px',
        height: '44px'
      }}
    >
      {number}
    </button>
  );

  return (
    <div className="flex flex-col gap-3 w-full px-2">
      {/* Function Keys Row 1 */}
      <div className="grid grid-cols-6 gap-2">
        <MCDUButton label="DIR" onClick={() => onKeyPress('DIR')} className="text-sm py-2.5" />
        <MCDUButton label="PROG" onClick={() => onKeyPress('PROG')} className="text-sm py-2.5" />
        <MCDUButton label="PERF" onClick={() => onKeyPress('PERF')} className="text-sm py-2.5" />
        <MCDUButton label="INIT" onClick={() => onKeyPress('INIT')} className="text-sm py-2.5" />
        <MCDUButton label="DATA" onClick={() => onKeyPress('DATA')} className="text-sm py-2.5" />
        <MCDUButton label="BRT" onClick={() => { }} className="text-xs py-2.5" />
      </div>

      {/* Function Keys Row 2 */}
      <div className="grid grid-cols-6 gap-2">
        <MCDUButton label={<span>F-PLN</span>} onClick={() => onKeyPress('FPLN')} className="text-xs py-2.5" />
        <MCDUButton label={<span className="leading-tight">RAD<br />NAV</span>} onClick={() => onKeyPress('RAD')} className="text-xs py-2.5" />
        <MCDUButton label={<span className="leading-tight">FUEL<br />PRED</span>} onClick={() => onKeyPress('FUEL')} className="text-xs py-2.5" />
        <MCDUButton label={<span className="leading-tight">SEC<br />F-PLN</span>} onClick={() => onKeyPress('SEC')} className="text-xs py-2.5" />
        <MCDUButton label={<span className="leading-tight">ATC<br />COMM</span>} onClick={() => onKeyPress('ATC')} className="text-xs py-2.5" />
        <MCDUButton label={<span className="leading-tight">MCDU<br />MENU</span>} onClick={() => onKeyPress('MENU')} className="text-xs py-2.5" />
      </div>

      {/* Airport and Arrow Keys Row */}
      <div className="grid grid-cols-6 gap-2">
        <div className="col-span-2">
          <MCDUButton label={<span className="leading-tight">AIR<br />PORT</span>} onClick={() => onKeyPress('AIRPORT')} className="text-sm py-4 w-full" />
        </div>
        <div className="col-span-4 grid grid-cols-2 gap-2">
          <MCDUButton label="←" onClick={() => onKeyPress('←')} className="text-xl py-4" />
          <MCDUButton label="↑" onClick={() => onKeyPress('↑')} className="text-xl py-4" />
          <MCDUButton label="→" onClick={() => onKeyPress('→')} className="text-xl py-4" />
          <MCDUButton label="↓" onClick={() => onKeyPress('↓')} className="text-xl py-4" />
        </div>
      </div>

      {/* Main Keyboard - Numbers and Letters */}
      <div className="flex gap-3 mt-1">
        {/* Left side - Number pad (3 columns) */}
        <div className="grid grid-cols-3 gap-2 flex-shrink-0">
          <NumButton number="1" onClick={onKeyPress} />
          <NumButton number="2" onClick={onKeyPress} />
          <NumButton number="3" onClick={onKeyPress} />
          <NumButton number="4" onClick={onKeyPress} />
          <NumButton number="5" onClick={onKeyPress} />
          <NumButton number="6" onClick={onKeyPress} />
          <NumButton number="7" onClick={onKeyPress} />
          <NumButton number="8" onClick={onKeyPress} />
          <NumButton number="9" onClick={onKeyPress} />
          <MCDUButton label="." onClick={() => onKeyPress('.')} className="text-xl rounded-full" style={{ width: '44px', height: '44px', padding: '0' }} />
          <NumButton number="0" onClick={onKeyPress} />
          <MCDUButton label="+/-" onClick={() => onKeyPress('+/-')} className="text-xs rounded-full" style={{ width: '44px', height: '44px', padding: '0' }} />
        </div>

        {/* Right side - Letter grid (5 columns) */}
        <div className="grid grid-cols-5 gap-2 flex-1">
          <AlphaButton letter="A" onClick={onKeyPress} />
          <AlphaButton letter="B" onClick={onKeyPress} />
          <AlphaButton letter="C" onClick={onKeyPress} />
          <AlphaButton letter="D" onClick={onKeyPress} />
          <AlphaButton letter="E" onClick={onKeyPress} boxed={true} />

          <AlphaButton letter="F" onClick={onKeyPress} />
          <AlphaButton letter="G" onClick={onKeyPress} />
          <AlphaButton letter="H" onClick={onKeyPress} />
          <AlphaButton letter="I" onClick={onKeyPress} />
          <AlphaButton letter="J" onClick={onKeyPress} />

          <AlphaButton letter="K" onClick={onKeyPress} />
          <AlphaButton letter="L" onClick={onKeyPress} />
          <AlphaButton letter="M" onClick={onKeyPress} />
          <AlphaButton letter="N" onClick={onKeyPress} boxed={true} />
          <AlphaButton letter="O" onClick={onKeyPress} />

          <AlphaButton letter="P" onClick={onKeyPress} />
          <AlphaButton letter="Q" onClick={onKeyPress} />
          <AlphaButton letter="R" onClick={onKeyPress} />
          <AlphaButton letter="S" onClick={onKeyPress} boxed={true} />
          <AlphaButton letter="T" onClick={onKeyPress} />

          <AlphaButton letter="U" onClick={onKeyPress} />
          <AlphaButton letter="V" onClick={onKeyPress} />
          <AlphaButton letter="W" onClick={onKeyPress} boxed={true} />
          <AlphaButton letter="X" onClick={onKeyPress} />
          <AlphaButton letter="Y" onClick={onKeyPress} />

          <AlphaButton letter="Z" onClick={onKeyPress} />
          <MCDUButton label="/" onClick={() => onKeyPress('/')} className="text-xl" style={{ height: '44px', padding: '8px' }} />
          <MCDUButton label="SP" onClick={() => onKeyPress(' ')} className="text-xs" style={{ height: '44px', padding: '8px' }} />
          <MCDUButton label="OVFY" onClick={() => onKeyPress('OVFY')} className="text-xs" style={{ height: '44px', padding: '6px' }} />
          <MCDUButton label="CLR" onClick={() => onKeyPress('CLR')} className="text-xs" style={{ height: '44px', padding: '8px' }} />
        </div>
      </div>
    </div>
  );
};

export default Keyboard;
