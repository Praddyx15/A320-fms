const fs = require('fs');
const path = require('path');

const ARINC_FILE = path.join('c:', 'Users', 'ADMIN', 'Desktop', 'Miscel', 'A320-fms-main', 'Arinc 424', 'arinc424-main', 'arinc424-main', 'data', 'CIFP', 'FAACIFP18_230223');
const OUTPUT_FILE = path.join('c:', 'Users', 'ADMIN', 'Desktop', 'Miscel', 'A320-fms-main', 'A320-fms-main', 'src', 'data', 'airports.json');

console.log(`Analyzing ARINC 424 file...`);

const buffer = fs.readFileSync(ARINC_FILE);
const content = buffer.toString('ascii');
const lines = content.split(/\r?\n/);
const airports = [];

// ARINC 424 records are 132 chars long.
// Usually:
// Col 1: Record Type (S)
// Col 5: Section Code (P for Airport)
// Col 6: Subsection Code (A for Airport)
// Col 7-10: Airport Identifier
// Col 11-12: ICAO Region
// Col 94-123: Airport Name

lines.forEach((line, index) => {
    if (line.length < 120) return;
    
    const section = line.substring(4, 5);
    const subSection = line.substring(5, 6);
    
    // Check for Section P (Procedure/Port), SubSection A (Airport)
    // Or in this specific file, it seems Section 'A', SubSection 'P'? 
    // Let's check both or look for the "NAR" marker which was at index 90 in my previous read.
    
    // In the sample: line 241 "SCAND        ADK"
    // 'S' (0), 'CAN' (1,2,3), 'D' (4), ' ' (5)
    // index 4 is 'D'.
    
    if (line.substring(90, 93) === 'NAR' || line.includes('NAR')) {
        const narIndex = line.indexOf('NAR');
        const namePart = line.substring(narIndex + 3, narIndex + 33).trim();
        
        const parts = line.trim().split(/\s+/);
        const icao = parts[1];
        
        // Extract Coordinates (Approximate positions based on standard ARINC 424)
        // ADK PA011400 DUW ADK N51521587W176402739
        const latStr = line.match(/[NS]\d{8}/);
        const lonStr = line.match(/[EW]\d{9}/);
        
        let lat = null;
        let lon = null;
        
        if (latStr && lonStr) {
            const l = latStr[0];
            const ln = lonStr[0];
            
            // Convert to Decimal Degrees
            const latDeg = parseInt(l.substring(1, 3));
            const latMin = parseInt(l.substring(3, 5));
            const latSec = parseInt(l.substring(5, 9)) / 100;
            lat = latDeg + latMin / 60 + latSec / 3600;
            if (l[0] === 'S') lat = -lat;
            
            const lonDeg = parseInt(ln.substring(1, 4));
            const lonMin = parseInt(ln.substring(4, 6));
            const lonSec = parseInt(ln.substring(6, 10)) / 100;
            lon = lonDeg + lonMin / 60 + lonSec / 3600;
            if (ln[0] === 'W') lon = -lon;
        }
        
        if (icao && icao.length <= 4 && namePart) {
            airports.push({ 
                icao: icao.toUpperCase(), 
                name: namePart,
                lat: lat ? parseFloat(lat.toFixed(6)) : null,
                lon: lon ? parseFloat(lon.toFixed(6)) : null
            });
        }
    }
});

const uniqueAirports = [];
const seenIcao = new Set();
airports.forEach(a => {
    if (!seenIcao.has(a.icao)) {
        uniqueAirports.push(a);
        seenIcao.add(a.icao);
    }
});

console.log(`Found ${uniqueAirports.length} unique airports.`);
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(uniqueAirports, null, 2));
