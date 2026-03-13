import React from "react";

interface ECAMLowerDisplayProps {
    selectedPage: string;
}

const ECAMLowerDisplay: React.FC<ECAMLowerDisplayProps> = ({ selectedPage }) => {
    const renderPage = () => {
        switch (selectedPage) {
            case "ENG":
                return renderEngPage();
            case "BLEED":
                return renderBleedPage();
            case "PRESS":
                return renderPressPage();
            case "ELEC":
                return renderElecPage();
            case "HYD":
                return renderHydPage();
            case "FUEL":
                return renderFuelPage();
            case "APU":
                return renderApuPage();
            case "COND":
                return renderCondPage();
            case "DOOR":
                return renderDoorPage();
            case "WHEEL":
                return renderWheelPage();
            case "F/CTL":
                return renderFctlPage();
            case "STS":
                return renderStsPage();
            default:
                return renderEngPage();
        }
    };

    const renderEngPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">ENG</text>

            {/* Engine Oil */}
            <text x="100" y="80" fill="#00ff00" fontSize="14" fontFamily="monospace">OIL</text>
            <text x="80" y="110" fill="#ffffff" fontSize="11" fontFamily="monospace">PSI</text>
            <text x="120" y="110" fill="#00ff00" fontSize="13" fontFamily="monospace">85</text>
            <text x="80" y="130" fill="#ffffff" fontSize="11" fontFamily="monospace">°C</text>
            <text x="120" y="130" fill="#00ff00" fontSize="13" fontFamily="monospace">75</text>

            <text x="380" y="110" fill="#00ff00" fontSize="13" fontFamily="monospace">82</text>
            <text x="380" y="130" fill="#00ff00" fontSize="13" fontFamily="monospace">72</text>

            {/* Vibration */}
            <text x="100" y="180" fill="#00ff00" fontSize="14" fontFamily="monospace">VIB</text>
            <text x="80" y="210" fill="#ffffff" fontSize="11" fontFamily="monospace">N1</text>
            <text x="120" y="210" fill="#00ff00" fontSize="13" fontFamily="monospace">0.3</text>
            <text x="80" y="230" fill="#ffffff" fontSize="11" fontFamily="monospace">N2</text>
            <text x="120" y="230" fill="#00ff00" fontSize="13" fontFamily="monospace">0.2</text>

            <text x="380" y="210" fill="#00ff00" fontSize="13" fontFamily="monospace">0.4</text>
            <text x="380" y="230" fill="#00ff00" fontSize="13" fontFamily="monospace">0.3</text>
        </svg>
    );

    const renderBleedPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">BLEED</text>

            {/* Engine Bleed */}
            <text x="50" y="80" fill="#00ff00" fontSize="12" fontFamily="monospace">ENG 1</text>
            <circle cx="100" cy="120" r="15" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="100" y="125" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">ON</text>

            <line x1="115" y1="120" x2="200" y2="120" stroke="#00ff00" strokeWidth="3" />

            {/* APU Bleed */}
            <text x="200" y="80" fill="#00ff00" fontSize="12" fontFamily="monospace">APU</text>
            <circle cx="220" cy="120" r="15" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="220" y="125" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">OFF</text>

            {/* Pack 1 */}
            <text x="50" y="200" fill="#00ff00" fontSize="12" fontFamily="monospace">PACK 1</text>
            <rect x="80" y="210" width="60" height="30" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="110" y="230" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">ON</text>

            {/* Pack 2 */}
            <text x="350" y="200" fill="#00ff00" fontSize="12" fontFamily="monospace">PACK 2</text>
            <rect x="360" y="210" width="60" height="30" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="390" y="230" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">ON</text>

            {/* Engine 2 Bleed */}
            <text x="400" y="80" fill="#00ff00" fontSize="12" fontFamily="monospace">ENG 2</text>
            <circle cx="400" cy="120" r="15" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="400" y="125" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">ON</text>
        </svg>
    );

    const renderPressPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">PRESS</text>

            {/* Cabin Altitude */}
            <text x="50" y="80" fill="#ffffff" fontSize="12" fontFamily="monospace">CAB ALT</text>
            <text x="150" y="80" fill="#00ff00" fontSize="16" fontFamily="monospace">6850</text>
            <text x="220" y="80" fill="#ffffff" fontSize="11" fontFamily="monospace">FT</text>

            {/* Cabin VS */}
            <text x="50" y="120" fill="#ffffff" fontSize="12" fontFamily="monospace">CAB V/S</text>
            <text x="150" y="120" fill="#00ff00" fontSize="16" fontFamily="monospace">-350</text>
            <text x="220" y="120" fill="#ffffff" fontSize="11" fontFamily="monospace">FT/MIN</text>

            {/* Delta P */}
            <text x="50" y="160" fill="#ffffff" fontSize="12" fontFamily="monospace">DELTA P</text>
            <text x="150" y="160" fill="#00ff00" fontSize="16" fontFamily="monospace">7.8</text>
            <text x="200" y="160" fill="#ffffff" fontSize="11" fontFamily="monospace">PSI</text>

            {/* Landing Elevation */}
            <text x="50" y="220" fill="#ffffff" fontSize="12" fontFamily="monospace">LDG ELEV</text>
            <text x="150" y="220" fill="#00ffff" fontSize="14" fontFamily="monospace">AUTO</text>

            {/* Outflow Valve */}
            <text x="300" y="80" fill="#ffffff" fontSize="12" fontFamily="monospace">OUTFLOW VLV</text>
            <text x="400" y="80" fill="#00ff00" fontSize="14" fontFamily="monospace">45%</text>
        </svg>
    );

    const renderElecPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">ELEC</text>

            {/* Generators */}
            <text x="80" y="80" fill="#00ff00" fontSize="13" fontFamily="monospace">GEN 1</text>
            <text x="70" y="110" fill="#ffffff" fontSize="11" fontFamily="monospace">115V</text>
            <text x="120" y="110" fill="#00ff00" fontSize="12" fontFamily="monospace">400Hz</text>

            <text x="380" y="80" fill="#00ff00" fontSize="13" fontFamily="monospace">GEN 2</text>
            <text x="370" y="110" fill="#ffffff" fontSize="11" fontFamily="monospace">115V</text>
            <text x="420" y="110" fill="#00ff00" fontSize="12" fontFamily="monospace">400Hz</text>

            {/* Buses */}
            <rect x="180" y="150" width="140" height="40" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="250" y="175" fill="#00ff00" fontSize="13" textAnchor="middle" fontFamily="monospace">AC BUS 1</text>

            <rect x="180" y="210" width="140" height="40" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="250" y="235" fill="#00ff00" fontSize="13" textAnchor="middle" fontFamily="monospace">AC BUS 2</text>

            {/* Batteries */}
            <text x="50" y="300" fill="#00ff00" fontSize="12" fontFamily="monospace">BAT 1</text>
            <text x="50" y="320" fill="#00ff00" fontSize="11" fontFamily="monospace">28V</text>

            <text x="400" y="300" fill="#00ff00" fontSize="12" fontFamily="monospace">BAT 2</text>
            <text x="400" y="320" fill="#00ff00" fontSize="11" fontFamily="monospace">28V</text>
        </svg>
    );

    const renderHydPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">HYD</text>

            {/* Green System */}
            <text x="80" y="80" fill="#00ff00" fontSize="14" fontFamily="monospace">GREEN</text>
            <text x="60" y="110" fill="#ffffff" fontSize="11" fontFamily="monospace">PSI</text>
            <text x="100" y="110" fill="#00ff00" fontSize="13" fontFamily="monospace">3000</text>
            <text x="60" y="135" fill="#ffffff" fontSize="11" fontFamily="monospace">QTY</text>
            <text x="100" y="135" fill="#00ff00" fontSize="13" fontFamily="monospace">12.5</text>

            {/* Blue System */}
            <text x="220" y="80" fill="#00ffff" fontSize="14" fontFamily="monospace">BLUE</text>
            <text x="200" y="110" fill="#ffffff" fontSize="11" fontFamily="monospace">PSI</text>
            <text x="240" y="110" fill="#00ffff" fontSize="13" fontFamily="monospace">3000</text>
            <text x="200" y="135" fill="#ffffff" fontSize="11" fontFamily="monospace">QTY</text>
            <text x="240" y="135" fill="#00ffff" fontSize="13" fontFamily="monospace">6.0</text>

            {/* Yellow System */}
            <text x="360" y="80" fill="#ffaa00" fontSize="14" fontFamily="monospace">YELLOW</text>
            <text x="340" y="110" fill="#ffffff" fontSize="11" fontFamily="monospace">PSI</text>
            <text x="390" y="110" fill="#ffaa00" fontSize="13" fontFamily="monospace">3000</text>
            <text x="340" y="135" fill="#ffffff" fontSize="11" fontFamily="monospace">QTY</text>
            <text x="390" y="135" fill="#ffaa00" fontSize="13" fontFamily="monospace">12.5</text>

            {/* PTU */}
            <text x="200" y="200" fill="#00ff00" fontSize="12" fontFamily="monospace">PTU</text>
            <text x="250" y="200" fill="#00ff00" fontSize="11" fontFamily="monospace">AVAIL</text>
        </svg>
    );

    const renderFuelPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">FUEL</text>

            {/* Left Tank */}
            <rect x="50" y="80" width="80" height="120" fill="none" stroke="#00ff00" strokeWidth="2" />
            <rect x="50" y="140" width="80" height="60" fill="#00ff00" opacity="0.3" />
            <text x="90" y="60" fill="#00ff00" fontSize="12" textAnchor="middle" fontFamily="monospace">LEFT</text>
            <text x="90" y="230" fill="#00ff00" fontSize="14" textAnchor="middle" fontFamily="monospace">5200</text>

            {/* Center Tank */}
            <rect x="210" y="80" width="80" height="120" fill="none" stroke="#00ff00" strokeWidth="2" />
            <rect x="210" y="160" width="80" height="40" fill="#00ff00" opacity="0.3" />
            <text x="250" y="60" fill="#00ff00" fontSize="12" textAnchor="middle" fontFamily="monospace">CENTER</text>
            <text x="250" y="230" fill="#00ff00" fontSize="14" textAnchor="middle" fontFamily="monospace">2400</text>

            {/* Right Tank */}
            <rect x="370" y="80" width="80" height="120" fill="none" stroke="#00ff00" strokeWidth="2" />
            <rect x="370" y="140" width="80" height="60" fill="#00ff00" opacity="0.3" />
            <text x="410" y="60" fill="#00ff00" fontSize="12" textAnchor="middle" fontFamily="monospace">RIGHT</text>
            <text x="410" y="230" fill="#00ff00" fontSize="14" textAnchor="middle" fontFamily="monospace">5300</text>

            {/* Total */}
            <text x="250" y="280" fill="#ffffff" fontSize="12" textAnchor="middle" fontFamily="monospace">TOTAL</text>
            <text x="250" y="310" fill="#00ff00" fontSize="16" textAnchor="middle" fontFamily="monospace">12900 KG</text>
        </svg>
    );

    const renderApuPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">APU</text>

            <text x="150" y="100" fill="#ffffff" fontSize="12" fontFamily="monospace">N</text>
            <text x="250" y="100" fill="#00ff00" fontSize="16" fontFamily="monospace">100%</text>

            <text x="150" y="140" fill="#ffffff" fontSize="12" fontFamily="monospace">EGT</text>
            <text x="250" y="140" fill="#00ff00" fontSize="16" fontFamily="monospace">620°C</text>

            <text x="150" y="180" fill="#ffffff" fontSize="12" fontFamily="monospace">FLAP</text>
            <text x="250" y="180" fill="#00ff00" fontSize="14" fontFamily="monospace">OPEN</text>

            <text x="150" y="220" fill="#ffffff" fontSize="12" fontFamily="monospace">BLEED</text>
            <text x="250" y="220" fill="#00ff00" fontSize="14" fontFamily="monospace">ON</text>
        </svg>
    );

    const renderCondPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">COND</text>

            <text x="100" y="80" fill="#ffffff" fontSize="12" fontFamily="monospace">CKPT</text>
            <text x="180" y="80" fill="#00ff00" fontSize="14" fontFamily="monospace">24°C</text>

            <text x="100" y="120" fill="#ffffff" fontSize="12" fontFamily="monospace">FWD</text>
            <text x="180" y="120" fill="#00ff00" fontSize="14" fontFamily="monospace">23°C</text>

            <text x="100" y="160" fill="#ffffff" fontSize="12" fontFamily="monospace">AFT</text>
            <text x="180" y="160" fill="#00ff00" fontSize="14" fontFamily="monospace">24°C</text>
        </svg>
    );

    const renderDoorPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">DOOR</text>

            {/* Aircraft outline */}
            <rect x="150" y="100" width="200" height="200" fill="none" stroke="#ffffff" strokeWidth="2" />

            {/* Doors */}
            <text x="120" y="140" fill="#00ff00" fontSize="11" fontFamily="monospace">1L</text>
            <rect x="145" y="130" width="10" height="20" fill="#00ff00" />

            <text x="360" y="140" fill="#00ff00" fontSize="11" fontFamily="monospace">1R</text>
            <rect x="345" y="130" width="10" height="20" fill="#00ff00" />

            <text x="120" y="260" fill="#00ff00" fontSize="11" fontFamily="monospace">2L</text>
            <rect x="145" y="250" width="10" height="20" fill="#00ff00" />

            <text x="360" y="260" fill="#00ff00" fontSize="11" fontFamily="monospace">2R</text>
            <rect x="345" y="250" width="10" height="20" fill="#00ff00" />

            <text x="250" y="340" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">ALL DOORS CLOSED</text>
        </svg>
    );

    const renderWheelPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">WHEEL</text>

            {/* Nose Gear */}
            <text x="250" y="80" fill="#00ff00" fontSize="12" textAnchor="middle" fontFamily="monospace">NOSE</text>
            <circle cx="250" cy="110" r="20" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="250" y="150" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">UP</text>

            {/* Left Main Gear */}
            <text x="150" y="220" fill="#00ff00" fontSize="12" textAnchor="middle" fontFamily="monospace">L MAIN</text>
            <circle cx="150" cy="250" r="20" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="150" y="290" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">UP</text>

            {/* Right Main Gear */}
            <text x="350" y="220" fill="#00ff00" fontSize="12" textAnchor="middle" fontFamily="monospace">R MAIN</text>
            <circle cx="350" cy="250" r="20" fill="none" stroke="#00ff00" strokeWidth="2" />
            <text x="350" y="290" fill="#00ff00" fontSize="11" textAnchor="middle" fontFamily="monospace">UP</text>
        </svg>
    );

    const renderFctlPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">F/CTL</text>

            <text x="100" y="80" fill="#00ff00" fontSize="12" fontFamily="monospace">ELAC 1</text>
            <text x="200" y="80" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>

            <text x="100" y="110" fill="#00ff00" fontSize="12" fontFamily="monospace">ELAC 2</text>
            <text x="200" y="110" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>

            <text x="100" y="150" fill="#00ff00" fontSize="12" fontFamily="monospace">SEC 1</text>
            <text x="200" y="150" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>

            <text x="100" y="180" fill="#00ff00" fontSize="12" fontFamily="monospace">SEC 2</text>
            <text x="200" y="180" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>

            <text x="100" y="210" fill="#00ff00" fontSize="12" fontFamily="monospace">SEC 3</text>
            <text x="200" y="210" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>

            <text x="300" y="80" fill="#00ff00" fontSize="12" fontFamily="monospace">FAC 1</text>
            <text x="400" y="80" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>

            <text x="300" y="110" fill="#00ff00" fontSize="12" fontFamily="monospace">FAC 2</text>
            <text x="400" y="110" fill="#00ff00" fontSize="11" fontFamily="monospace">ON</text>
        </svg>
    );

    const renderStsPage = () => (
        <svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">
            <text x="250" y="30" fill="#00ffff" fontSize="18" textAnchor="middle" fontFamily="monospace">STATUS</text>

            <text x="50" y="80" fill="#00ff00" fontSize="12" fontFamily="monospace">ALL SYSTEMS NORMAL</text>

            <text x="50" y="140" fill="#ffffff" fontSize="11" fontFamily="monospace">LAST LEG:</text>
            <text x="50" y="165" fill="#00ffff" fontSize="11" fontFamily="monospace">LFPG - EGLL</text>
            <text x="50" y="185" fill="#00ffff" fontSize="11" fontFamily="monospace">FLT TIME: 01:15</text>
        </svg>
    );

    return (
        <div className="w-full h-full bg-black">
            {renderPage()}
        </div>
    );
};

export default ECAMLowerDisplay;
