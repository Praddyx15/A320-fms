// Tutorial System Data Models and Content

export interface TutorialStep {
  id: string;
  title: string;
  instructions: string;
  targetSelector: string;
  action: 'click' | 'input' | 'observe' | 'wait';
  expectedValue?: string;
  validation?: string; // Function name from tutorialValidation.ts
  hint?: string;
  timeout?: number; // Seconds before auto-fail
  allowSkip?: boolean;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  category: 'mcdu' | 'flight-plan' | 'performance' | 'navigation' | 'emergency';
  steps: TutorialStep[];
  allowInteractionDuringTutorial?: boolean;
}

export interface TutorialProgress {
  tutorialId: string;
  currentStep: number;
  completed: boolean;
  startedAt: number;
  completedAt?: number;
  score?: number;
}

export interface ExamResult {
  examId: string;
  tutorialId: string;
  score: number;
  totalSteps: number;
  correctSteps: number;
  timeElapsed: number;
  actionLog: ExamAction[];
  completedAt: number;
}

export interface ExamAction {
  stepId: string;
  timestamp: number;
  action: string;
  correct: boolean;
  timeSpent: number;
}

// Built-in Tutorials
export const TUTORIALS: Tutorial[] = [
  {
    id: 'mcdu-basics',
    title: 'MCDU Basics',
    description: 'Learn the fundamentals of the Multi-Function Control and Display Unit',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    category: 'mcdu',
    allowInteractionDuringTutorial: false,
    steps: [
      {
        id: 'mcdu-power',
        title: 'Locate the MCDU',
        instructions: 'The MCDU is the primary interface for flight management. Switch to MCDU Focus Mode to begin.',
        targetSelector: '[data-mode="mcdu-focus"]',
        action: 'click',
        validation: 'validateModeSwitch',
        hint: 'Look for the interface mode selector in the header',
        timeout: 30,
        allowSkip: false,
      },
      {
        id: 'mcdu-menu',
        title: 'Access MCDU Menu',
        instructions: 'Press the MENU button to access the main MCDU menu page.',
        targetSelector: '[data-key="MENU"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'MENU',
        hint: 'The MENU button is located on the left side of the keyboard',
        timeout: 20,
        allowSkip: false,
      },
      {
        id: 'mcdu-init',
        title: 'Navigate to INIT Page',
        instructions: 'Press the INIT button to access the initialization page where flight setup begins.',
        targetSelector: '[data-key="INIT"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'INIT',
        hint: 'The INIT button is in the top row of function keys',
        timeout: 20,
        allowSkip: false,
      },
      {
        id: 'mcdu-scratchpad-intro',
        title: 'Understanding the Scratchpad',
        instructions: 'The scratchpad is where you type data before sending it to fields. Observe the scratchpad at the bottom of the display.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'observe',
        hint: 'The scratchpad shows what you type and displays messages',
        allowSkip: true,
      },
      {
        id: 'mcdu-type-airport',
        title: 'Enter Departure Airport',
        instructions: 'Type "KJFK" using the alphanumeric keyboard.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: 'KJFK',
        validation: 'validateScratchpad',
        hint: 'Use the letter buttons on the keyboard to spell K-J-F-K',
        timeout: 30,
        allowSkip: false,
      },
      {
        id: 'mcdu-lsk-l1',
        title: 'Use Line Select Key',
        instructions: 'Press the L1 line select key (left side, first row) to enter KJFK into the FROM field.',
        targetSelector: '[data-lsk="L1"]',
        action: 'click',
        validation: 'validateLSKPress',
        expectedValue: 'L1',
        hint: 'Line select keys are the buttons on the sides of the display',
        timeout: 20,
        allowSkip: false,
      },
      {
        id: 'mcdu-clear',
        title: 'Clear the Scratchpad',
        instructions: 'Press the CLR button to clear the scratchpad.',
        targetSelector: '[data-key="CLR"]',
        action: 'click',
        validation: 'validateScratchpad',
        expectedValue: '',
        hint: 'CLR button is on the right side of the keyboard',
        timeout: 15,
        allowSkip: false,
      },
      {
        id: 'mcdu-complete',
        title: 'Tutorial Complete',
        instructions: 'Congratulations! You have learned the basics of MCDU operation.',
        targetSelector: 'body',
        action: 'observe',
        hint: 'Click Next to complete the tutorial',
        allowSkip: true,
      },
    ],
  },
  {
    id: 'flight-plan-entry',
    title: 'Flight Plan Entry',
    description: 'Learn how to create and modify a complete flight plan',
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    category: 'flight-plan',
    steps: [
      {
        id: 'fpln-access',
        title: 'Access Flight Plan',
        instructions: 'Press the F-PLN button to access the flight plan page.',
        targetSelector: '[data-key="F-PLN"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'F-PLN',
        hint: 'F-PLN is in the main function key row',
        timeout: 20,
      },
      {
        id: 'fpln-from',
        title: 'Enter Departure',
        instructions: 'Enter departure airport KSFO using scratchpad and L1.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: 'KSFO',
        validation: 'validateScratchpad',
        hint: 'Type K-S-F-O then press L1',
        timeout: 30,
      },
      {
        id: 'fpln-to',
        title: 'Enter Destination',
        instructions: 'Enter destination airport KLAX using scratchpad and L2.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: 'KLAX',
        validation: 'validateScratchpad',
        hint: 'Type K-L-A-X then press L2',
        timeout: 30,
      },
      {
        id: 'fpln-waypoint',
        title: 'Add Waypoint',
        instructions: 'Add waypoint KADDY by typing it and pressing R2.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: 'KADDY',
        validation: 'validateScratchpad',
        hint: 'Waypoints connect your route segments',
        timeout: 30,
      },
      {
        id: 'fpln-review',
        title: 'Review Flight Plan',
        instructions: 'Your basic flight plan is now complete. Review the route display.',
        targetSelector: '[data-page="fpln"]',
        action: 'observe',
        hint: 'The flight plan shows FROM → waypoints → TO',
        allowSkip: true,
      },
    ],
  },
  {
    id: 'performance-setup',
    title: 'Performance Setup',
    description: 'Configure aircraft performance parameters for takeoff and cruise',
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    category: 'performance',
    steps: [
      {
        id: 'perf-access',
        title: 'Access Performance Page',
        instructions: 'Press the PERF button to access performance calculations.',
        targetSelector: '[data-key="PERF"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'PERF',
        hint: 'PERF button is in the function key row',
        timeout: 20,
      },
      {
        id: 'perf-zfw',
        title: 'Enter Zero Fuel Weight',
        instructions: 'Enter zero fuel weight 62.5 (in tons) using scratchpad and L1.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: '62.5',
        validation: 'validateScratchpad',
        hint: 'ZFW is aircraft weight without fuel',
        timeout: 30,
      },
      {
        id: 'perf-block',
        title: 'Enter Block Fuel',
        instructions: 'Enter block fuel 12.5 (in tons) using scratchpad and L2.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: '12.5',
        validation: 'validateScratchpad',
        hint: 'Block fuel is total fuel for the flight',
        timeout: 30,
      },
      {
        id: 'perf-cruise-fl',
        title: 'Set Cruise Flight Level',
        instructions: 'Enter cruise altitude FL350 using scratchpad and R1.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: 'FL350',
        validation: 'validateScratchpad',
        hint: 'FL350 means 35,000 feet',
        timeout: 30,
      },
      {
        id: 'perf-complete',
        title: 'Performance Setup Complete',
        instructions: 'Basic performance parameters are now configured.',
        targetSelector: '[data-page="perf"]',
        action: 'observe',
        hint: 'The FMS will use these values for calculations',
        allowSkip: true,
      },
    ],
  },
  {
    id: 'sid-star-selection',
    title: 'SID/STAR Selection',
    description: 'Learn to select Standard Instrument Departure and Arrival procedures',
    difficulty: 'advanced',
    estimatedMinutes: 18,
    category: 'navigation',
    steps: [
      {
        id: 'sid-access-dep',
        title: 'Access Departure Page',
        instructions: 'From the F-PLN page, press R1 (DEPARTURE) to access SID selection.',
        targetSelector: '[data-lsk="R1"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'DEP',
        hint: 'Ensure you are on the F-PLN page first',
        timeout: 25,
      },
      {
        id: 'sid-select',
        title: 'Select SID',
        instructions: 'Choose a Standard Instrument Departure by pressing L2.',
        targetSelector: '[data-lsk="L2"]',
        action: 'click',
        validation: 'validateLSKPress',
        expectedValue: 'L2',
        hint: 'SIDs provide structured departure routes',
        timeout: 20,
      },
      {
        id: 'sid-runway',
        title: 'Confirm Runway',
        instructions: 'Select the departure runway by pressing L1.',
        targetSelector: '[data-lsk="L1"]',
        action: 'click',
        validation: 'validateLSKPress',
        expectedValue: 'L1',
        hint: 'Runway selection affects SID routing',
        timeout: 20,
      },
      {
        id: 'sid-insert',
        title: 'Insert SID into Flight Plan',
        instructions: 'Press R5 (INSERT) to add the SID to your flight plan.',
        targetSelector: '[data-lsk="R5"]',
        action: 'click',
        validation: 'validateLSKPress',
        expectedValue: 'R5',
        hint: 'This adds all SID waypoints automatically',
        timeout: 20,
      },
      {
        id: 'star-access-arr',
        title: 'Access Arrival Page',
        instructions: 'Return to F-PLN and press R2 (ARRIVAL) to access STAR selection.',
        targetSelector: '[data-lsk="R2"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'ARR',
        hint: 'STARs are the arrival equivalent of SIDs',
        timeout: 25,
      },
      {
        id: 'star-select',
        title: 'Select STAR',
        instructions: 'Choose a Standard Terminal Arrival Route by pressing L2.',
        targetSelector: '[data-lsk="L2"]',
        action: 'click',
        validation: 'validateLSKPress',
        expectedValue: 'L2',
        hint: 'STARs provide structured arrival routes',
        timeout: 20,
      },
      {
        id: 'star-complete',
        title: 'SID/STAR Setup Complete',
        instructions: 'Your flight plan now includes departure and arrival procedures.',
        targetSelector: 'body',
        action: 'observe',
        hint: 'These procedures ensure safe and efficient routing',
        allowSkip: true,
      },
    ],
  },
  {
    id: 'approach-setup',
    title: 'Approach Setup',
    description: 'Configure instrument approach procedures and parameters',
    difficulty: 'advanced',
    estimatedMinutes: 15,
    category: 'navigation',
    steps: [
      {
        id: 'appr-rad-nav',
        title: 'Access RAD NAV',
        instructions: 'Press the RAD NAV button to configure navigation radios.',
        targetSelector: '[data-key="RAD NAV"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'RAD NAV',
        hint: 'RAD NAV controls VOR, ILS, and ADF frequencies',
        timeout: 20,
      },
      {
        id: 'appr-ils-freq',
        title: 'Enter ILS Frequency',
        instructions: 'Enter ILS frequency 110.30 using scratchpad and L1.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: '110.30',
        validation: 'validateScratchpad',
        hint: 'ILS frequencies are between 108.0 and 111.95 MHz',
        timeout: 30,
      },
      {
        id: 'appr-course',
        title: 'Set ILS Course',
        instructions: 'Enter ILS course 270 using scratchpad and L2.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: '270',
        validation: 'validateScratchpad',
        hint: 'Course is the runway heading in degrees',
        timeout: 25,
      },
      {
        id: 'appr-perf-appr',
        title: 'Access Approach Performance',
        instructions: 'Press PERF button, then access approach page using R4.',
        targetSelector: '[data-lsk="R4"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'APPR',
        hint: 'Approach performance affects landing calculations',
        timeout: 25,
      },
      {
        id: 'appr-vapp',
        title: 'Set Approach Speed',
        instructions: 'Enter Vapp 138 knots using scratchpad and L1.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: '138',
        validation: 'validateScratchpad',
        hint: 'Vapp is the target approach speed',
        timeout: 25,
      },
      {
        id: 'appr-complete',
        title: 'Approach Setup Complete',
        instructions: 'Your approach is now configured and ready.',
        targetSelector: 'body',
        action: 'observe',
        hint: 'The autopilot can now fly the approach automatically',
        allowSkip: true,
      },
    ],
  },
  {
    id: 'emergency-diversion',
    title: 'Emergency Diversion',
    description: 'Learn emergency procedures for diverting to an alternate airport',
    difficulty: 'advanced',
    estimatedMinutes: 20,
    category: 'emergency',
    steps: [
      {
        id: 'emerg-recognize',
        title: 'Recognize Emergency',
        instructions: 'In a real emergency, first ensure aircraft control and crew safety. This is a simulated scenario.',
        targetSelector: 'body',
        action: 'observe',
        hint: 'Aviate, Navigate, Communicate - in that order',
        allowSkip: true,
      },
      {
        id: 'emerg-direct-to',
        title: 'Access Direct-To',
        instructions: 'Press DIR button to access direct routing to alternate airport.',
        targetSelector: '[data-key="DIR"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'DIR',
        hint: 'Direct-To provides immediate routing changes',
        timeout: 20,
      },
      {
        id: 'emerg-airport',
        title: 'Enter Alternate Airport',
        instructions: 'Enter nearest suitable airport KOAK using scratchpad and L1.',
        targetSelector: '[data-component="scratchpad"]',
        action: 'input',
        expectedValue: 'KOAK',
        validation: 'validateScratchpad',
        hint: 'Choose airport with suitable weather and runway',
        timeout: 30,
      },
      {
        id: 'emerg-activate',
        title: 'Activate Direct-To',
        instructions: 'Press R5 (ACTIVATE) to immediately route to alternate.',
        targetSelector: '[data-lsk="R5"]',
        action: 'click',
        validation: 'validateLSKPress',
        expectedValue: 'R5',
        hint: 'This bypasses remaining waypoints',
        timeout: 20,
      },
      {
        id: 'emerg-descent',
        title: 'Plan Emergency Descent',
        instructions: 'Access PERF page to review descent parameters.',
        targetSelector: '[data-key="PERF"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'PERF',
        hint: 'Consider fuel, pressurization, and terrain',
        timeout: 20,
      },
      {
        id: 'emerg-atc',
        title: 'Notify ATC',
        instructions: 'Access ATC COMM to declare emergency (simulated).',
        targetSelector: '[data-key="ATC COMM"]',
        action: 'click',
        validation: 'validatePageNavigation',
        expectedValue: 'ATC',
        hint: 'In reality, squawk 7700 and communicate situation',
        timeout: 20,
      },
      {
        id: 'emerg-complete',
        title: 'Emergency Diversion Complete',
        instructions: 'You have successfully initiated an emergency diversion procedure.',
        targetSelector: 'body',
        action: 'observe',
        hint: 'Remember: Aviate, Navigate, Communicate',
        allowSkip: true,
      },
    ],
  },
];

// Tutorial categories for organization
export const TUTORIAL_CATEGORIES = {
  mcdu: 'MCDU Operation',
  'flight-plan': 'Flight Planning',
  performance: 'Performance',
  navigation: 'Navigation',
  emergency: 'Emergency Procedures',
} as const;
