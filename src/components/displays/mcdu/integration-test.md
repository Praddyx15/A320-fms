# MCDU Integration Test Cases

## Test Case 1: Insert Waypoint via F-PLN Page

**Prerequisites:**
- Navigate to F-PLN page
- Existing waypoints should be visible

**Steps:**
1. Type waypoint name (e.g., "PARIS")
2. Type "/" separator
3. Type speed (e.g., "280")
4. Type "/" separator
5. Type flight level (e.g., "350")
6. Press OVFY or Enter key
7. Verify waypoint appears in list with format: PARIS FL350/280

**Expected Result:**
- Waypoint added to flight plan
- Scratchpad cleared
- Waypoint visible in list

**Error Cases:**
- Invalid waypoint name (<3 or >6 chars) → FORMAT ERROR
- Non-numeric speed/altitude → FORMAT ERROR

---

## Test Case 2: Compute Performance Data

**Prerequisites:**
- Navigate to PERF page
- Flight data must include ZFW and fuel

**Steps:**
1. View PERF TAKE OFF page
2. Verify V1, VR, V2 speeds are calculated
3. Check formula: V2 = 120 + (TOW - 58000)/200, clamped to [110, 190]
4. Verify V1 = V2 - 6
5. Verify VR = V1 + 4

**Expected Result:**
- V-speeds displayed in cyan color
- Values within valid ranges
- Calculations match formula

---

## Test Case 3: Send ATC Message

**Prerequisites:**
- Navigate to ATC COMM page

**Steps:**
1. Type message in keyboard (e.g., "REQUEST TAXI")
2. Press OVFY or Enter
3. Verify message appears in messages list
4. Check timestamp is current UTC time
5. Verify "from" field shows "PILOT"

**Expected Result:**
- Message added to ATC messages list
- Timestamp formatted as HH:MM
- Scratchpad cleared after send

---

## Test Case 4: Edit COST INDEX on INIT Page

**Prerequisites:**
- Navigate to INIT page

**Steps:**
1. Press L2 LSK (COST INDEX line)
2. Type new cost index value (e.g., "35")
3. Press OVFY
4. Verify value updates in display

**Expected Result:**
- Cost index updated in store
- Display shows new value in cyan
- Scratchpad cleared
- Selected line deselected

**Error Cases:**
- Non-numeric input → FORMAT ERROR
- Value > 999 → FORMAT ERROR
- Value < 0 → FORMAT ERROR

---

## Test Case 5: Edit CRZ FL on INIT Page

**Prerequisites:**
- Navigate to INIT page

**Steps:**
1. Press L3 LSK (CRZ FL line)
2. Type new flight level (e.g., "380")
3. Press OVFY
4. Verify cruise altitude updates

**Expected Result:**
- Cruise altitude set to FL * 100 (38000 ft)
- Display shows FL380
- Scratchpad cleared

**Error Cases:**
- Value > 450 → FORMAT ERROR
- Value < 0 → FORMAT ERROR

---

## Test Case 6: Delete Waypoint

**Prerequisites:**
- Navigate to F-PLN page
- At least one waypoint exists

**Steps:**
1. Type "CLR" in scratchpad
2. Press LSK next to waypoint to delete
3. Verify waypoint removed from list

**Expected Result:**
- Waypoint removed from flight plan
- List updates immediately
- Scratchpad cleared

---

## Test Case 7: View Progress Page

**Prerequisites:**
- Navigate to PROG page
- Flight simulation running

**Steps:**
1. Verify LAT/LON displayed
2. Check TRK and HDG values
3. Verify GS and TAS values
4. Check FOB calculation
5. Verify NEXT waypoint and ETA

**Expected Result:**
- All values displayed in correct format
- Real-time updates from telemetry
- FOB decreases based on fuel flow

---

## Test Case 8: View Fuel Prediction

**Prerequisites:**
- Navigate to FUEL PRED page
- Engine running with fuel flow

**Steps:**
1. Verify current FOB
2. Check FUEL FLOW value
3. Verify EFOB at destination
4. Check EXTRA fuel (should be green if positive)
5. Verify TIME to destination

**Expected Result:**
- EFOB calculated: FOB - (fuel_flow * time)
- EXTRA = EFOB - FINAL RESERVE
- Color coding: green if positive, red if negative

---

## Test Case 9: Keyboard Shortcuts

**Steps:**
1. Type alpha keys (A-Z) → should append to scratchpad
2. Type numeric keys (0-9) → should append to scratchpad
3. Press Backspace → should trigger CLR
4. Press Enter → should trigger OVFY
5. Press Space → should add space to scratchpad
6. Type "/" or "." → should append to scratchpad

**Expected Result:**
- All keyboard inputs work as physical keyboard
- Max 24 characters enforced
- CLR and OVFY function correctly

---

## Test Case 10: Scratchpad Format Error

**Steps:**
1. Navigate to F-PLN
2. Type invalid waypoint "AB" (too short)
3. Press OVFY
4. Verify "FORMAT ERROR" appears in scratchpad
5. Wait 2 seconds
6. Verify error clears automatically

**Expected Result:**
- Error text displayed in red
- Scratchpad error state set
- Auto-clear after 2 seconds
- No changes to flight plan

---

## Notes for Testers

- All pages should render without console errors
- State updates should be reflected immediately
- MCDU should work with both mouse clicks and keyboard
- Line select keys should highlight when line selected
- Scratchpad should never exceed 24 characters
- All user inputs must be validated before processing
