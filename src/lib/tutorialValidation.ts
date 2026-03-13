// Tutorial Validation Functions
// Pure functions that validate tutorial step completion based on store state

import type { EFISSettings } from '@/state/store';

export interface ValidationContext {
  mcduState?: {
    currentPage: string;
    scratchpad: string;
    lastLSKPressed?: string;
  };
  layoutState?: {
    currentMode: string;
  };
  efisSettings?: EFISSettings;
  flightData?: any;
}

/**
 * Validates mode switch (e.g., switching to MCDU Focus Mode)
 */
export function validateModeSwitch(
  context: ValidationContext,
  expectedMode: string
): boolean {
  return context.layoutState?.currentMode === expectedMode;
}

/**
 * Validates navigation to a specific MCDU page
 */
export function validatePageNavigation(
  context: ValidationContext,
  expectedPage: string
): boolean {
  const currentPage = context.mcduState?.currentPage?.toUpperCase() || '';
  const expected = expectedPage.toUpperCase();
  
  // Handle page name variations
  if (expected === 'MENU' && currentPage === 'MCDU MENU') return true;
  if (expected === 'F-PLN' && currentPage === 'FPLN') return true;
  if (expected === 'DEP' && currentPage === 'DEPARTURE') return true;
  if (expected === 'ARR' && currentPage === 'ARRIVAL') return true;
  if (expected === 'APPR' && currentPage === 'PERF APPR') return true;
  if (expected === 'DIR' && currentPage === 'DIRECT TO') return true;
  if (expected === 'ATC' && currentPage === 'ATC COMM') return true;
  
  return currentPage === expected || currentPage.includes(expected);
}

/**
 * Validates scratchpad content
 */
export function validateScratchpad(
  context: ValidationContext,
  expectedValue: string
): boolean {
  const scratchpad = context.mcduState?.scratchpad || '';
  
  // Empty check
  if (expectedValue === '' || expectedValue === null) {
    return scratchpad === '';
  }
  
  // Case-insensitive comparison for airport codes and text
  return scratchpad.toUpperCase() === expectedValue.toUpperCase();
}

/**
 * Validates that a specific LSK was pressed
 */
export function validateLSKPress(
  context: ValidationContext,
  expectedLSK: string
): boolean {
  return context.mcduState?.lastLSKPressed === expectedLSK;
}

/**
 * Validates flight data fields
 */
export function validateFlightData(
  context: ValidationContext,
  field: string,
  expectedValue: any
): boolean {
  if (!context.flightData) return false;
  
  const actualValue = context.flightData[field];
  
  // Type-aware comparison
  if (typeof expectedValue === 'number') {
    return Math.abs(actualValue - expectedValue) < 0.01;
  }
  
  if (typeof expectedValue === 'string') {
    return actualValue?.toUpperCase() === expectedValue.toUpperCase();
  }
  
  return actualValue === expectedValue;
}

/**
 * Validates a toggle state (e.g., EFIS overlay toggles)
 */
export function validateToggle(
  context: ValidationContext,
  stateField: string,
  expectedValue: boolean
): boolean {
  if (context.efisSettings && stateField in context.efisSettings) {
    return (context.efisSettings as any)[stateField] === expectedValue;
  }
  
  return false;
}

/**
 * Validates altitude within range
 */
export function validateAltitudeRange(
  context: ValidationContext,
  minAlt: number,
  maxAlt: number
): boolean {
  const altitude = context.flightData?.altitude || 0;
  return altitude >= minAlt && altitude <= maxAlt;
}

/**
 * Validates speed within range
 */
export function validateSpeedRange(
  context: ValidationContext,
  minSpeed: number,
  maxSpeed: number
): boolean {
  const speed = context.flightData?.ias || 0;
  return speed >= minSpeed && speed <= maxSpeed;
}

/**
 * Validates heading within tolerance
 */
export function validateHeading(
  context: ValidationContext,
  targetHeading: number,
  tolerance: number = 5
): boolean {
  const heading = context.flightData?.heading || 0;
  const diff = Math.abs(heading - targetHeading);
  
  // Handle wrap-around (e.g., 359° vs 1°)
  return Math.min(diff, 360 - diff) <= tolerance;
}

/**
 * Generic validator that calls the appropriate validation function
 */
export function validate(
  validationName: string,
  context: ValidationContext,
  expectedValue?: any
): boolean {
  switch (validationName) {
    case 'validateModeSwitch':
      return validateModeSwitch(context, expectedValue);
    case 'validatePageNavigation':
      return validatePageNavigation(context, expectedValue);
    case 'validateScratchpad':
      return validateScratchpad(context, expectedValue);
    case 'validateLSKPress':
      return validateLSKPress(context, expectedValue);
    case 'validateFlightData':
      return validateFlightData(context, expectedValue.field, expectedValue.value);
    case 'validateToggle':
      return validateToggle(context, expectedValue.field, expectedValue.value);
    case 'validateAltitudeRange':
      return validateAltitudeRange(context, expectedValue.min, expectedValue.max);
    case 'validateSpeedRange':
      return validateSpeedRange(context, expectedValue.min, expectedValue.max);
    case 'validateHeading':
      return validateHeading(context, expectedValue.heading, expectedValue.tolerance);
    default:
      console.warn(`Unknown validation function: ${validationName}`);
      return true; // Default to true for unknown validators
  }
}
