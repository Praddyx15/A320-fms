import React, { useEffect, useCallback } from "react";
import { useStore } from "@/state/store";
import MCDUFrame from "./MCDUFrame";
import MCDUScreen from "./MCDUScreen";
import Keyboard from "./Keyboard";
import LSKButtons from "./LSKButtons";
import "@/styles/mcdu.css";

import InitPage from "./pages/InitPage";
import FplnPage from "./pages/FplnPage";
import ProgPage from "./pages/ProgPage";
import PerfPage from "./pages/PerfPage";
import RadNavPage from "./pages/RadNavPage";
import FuelPredPage from "./pages/FuelPredPage";
import SysStatusPage from "./pages/SysStatusPage";
import WeatherPage from "./pages/WeatherPage";
import ATCCommPage from "./pages/ATCCommPage";
import MCDUMenuPage from "./pages/MCDUMenuPage";
import DirectToPage from "./pages/DirectToPage";
import DeparturePage from "./pages/DeparturePage";
import ArrivalPage from "./pages/ArrivalPage";
import DataIndexPage from "./pages/DataIndexPage";
import PosInitPage from "./pages/PosInitPage";
import IrsInitPage from "./pages/IrsInitPage";
import PerfCrzPage from "./pages/PerfCrzPage";
import PerfApprPage from "./pages/PerfApprPage";
import RteSelPage from "./pages/RteSelPage";
import AlternatePage from "./pages/AlternatePage";
import SecFplnPage from "./pages/SecFplnPage";
import InitBPage from "./pages/InitBPage";
import FmgcPage from "./pages/FmgcPage";
import AocPage from "./pages/AocPage";
import AtsuPage from "./pages/AtsuPage";
import FltInitPage from "./pages/FltInitPage";
import WindPage from "./pages/WindPage";
import GndTempPage from "./pages/GndTempPage";
import TropoPage from "./pages/TropoPage";
import WeatherReqPage from "./pages/WeatherReqPage";

function MCDU() {
  const currentPage = useStore((state) => state.fmsState.currentPage);
  const scratchpad = useStore((state) => state.fmsState.scratchpad);
  const scratchpadError = useStore((state) => state.fmsState.scratchpadError);
  const selectedLine = useStore((state) => state.fmsState.selectedLine);

  const updateScratchpad = useStore((state) => state.updateScratchpad);
  const clearScratchpad = useStore((state) => state.clearScratchpad);
  const setScratchpadError = useStore((state) => state.setScratchpadError);
  const selectLine = useStore((state) => state.selectLine);
  const setFMSPage = useStore((state) => state.setFMSPage);

  const handleLSK = useStore((state) => state.handleLSK);
  const scrollUp = useStore((state) => state.scrollUp);
  const scrollDown = useStore((state) => state.scrollDown);

  const handleKeyPress = useCallback((key: string) => {
    // Navigation keys
    if (['INIT', 'FPLN', 'PROG', 'PERF', 'RAD', 'FUEL', 'SEC', 'ATC', 'MENU', 'DIR', 'DATA'].includes(key)) {
      const pageMap: Record<string, string> = {
        'INIT': 'init', 'FPLN': 'fpln', 'PROG': 'prog', 'PERF': 'perf',
        'RAD': 'rad_nav', 'FUEL': 'fuel_pred', 'SEC': 'sec_fpln',
        'ATC': 'atc_comm', 'MENU': 'menu', 'DIR': 'dir_to', 'DATA': 'data_index'
      };
      setFMSPage(pageMap[key] || 'init');
      return;
    }

    if (key === 'CLR') {
      clearScratchpad();
      selectLine(null);
    } else if (key === 'OVFY') {
      // Existing OVFY logic
    } else if (key === '↑') {
      scrollUp();
    } else if (key === '↓') {
      scrollDown();
    } else if (key === '→' || key === '←') {
      // Page Cycling Logic
      if (currentPage === 'init') {
        setFMSPage('init_b');
      } else if (currentPage === 'init_b') {
        setFMSPage('init');
      }
    } else if (key.length === 1 || key === ' ') {
      updateScratchpad(scratchpad + key);
    }
  }, [scratchpad, currentPage, selectedLine, updateScratchpad, clearScratchpad, setScratchpadError, selectLine, setFMSPage, scrollUp, scrollDown]);

  const handleLineKey = useCallback((side: 'L' | 'R', num: number) => {
    handleLSK(side, num - 1);
  }, [handleLSK]);

  const renderPage = () => {
    switch (currentPage) {
      case 'init': return <InitPage />;
      case 'fpln': return <FplnPage />;
      case 'prog': return <ProgPage />;
      case 'perf': return <PerfPage />;
      case 'rad_nav': return <RadNavPage />;
      case 'fuel_pred': return <FuelPredPage />;
      case 'sys_status': return <SysStatusPage />;
      case 'weather': return <WeatherPage />;
      case 'atc_comm': return <ATCCommPage />;
      case 'menu': return <MCDUMenuPage />;
      case 'dir_to': return <DirectToPage />;
      case 'departure': return <DeparturePage />;
      case 'arrival': return <ArrivalPage />;
      case 'data_index': return <DataIndexPage />;
      case 'pos_init': return <PosInitPage />;
      case 'irs_init': return <IrsInitPage />;
      case 'perf_crz': return <PerfCrzPage />;
      case 'perf_appr': return <PerfApprPage />;
      case 'rte_sel': return <RteSelPage />;
      case 'alternate': return <AlternatePage />;
      case 'sec_fpln': return <SecFplnPage />;
      case 'init_b': return <InitBPage />;
      case 'fmgc': return <FmgcPage />;
      case 'aoc': return <AocPage />;
      case 'atsu': return <AtsuPage />;
      case 'flt_init': return <FltInitPage />;
      case 'wind': return <WindPage />;
      case 'gnd_temp': return <GndTempPage />;
      case 'tropo': return <TropoPage />;
      case 'weather_req': return <WeatherReqPage />;
      default: return <InitPage />;
    }
  };

  return (
    <MCDUFrame>
      <div className="mcdu-layout">
        {/* Top Section: Screen with LSKs */}
        <div className="mcdu-display-section">
          <LSKButtons side="L" onLSKPress={handleLineKey} activeButton={selectedLine !== null ? selectedLine + 1 : null} />

          <div className="mcdu-screen-wrapper">
            <MCDUScreen showFormatError={scratchpadError}>
              <div className="mcdu-content">
                {renderPage()}
              </div>
            </MCDUScreen>

            <div className={`mcdu-scratchpad ${scratchpadError ? 'mcdu-scratchpad-error' : ''}`}>
              <span className="mcdu-text-cyan">{scratchpad || '─'.repeat(24)}</span>
              {scratchpad && <span className="mcdu-scratchpad-cursor" />}
            </div>
          </div>

          <LSKButtons side="R" onLSKPress={handleLineKey} />
        </div>

        {/* Bottom Section: Keyboard */}
        <div className="mcdu-keyboard-section">
          <Keyboard onKeyPress={handleKeyPress} />
        </div>
      </div>
    </MCDUFrame>
  );
}

export default MCDU;
