import { PMode } from '../../types';

/**
 * Generates Radio Shack Extended Color BASIC source code for the given pixel data.
 * Targets the TRS-80 Color Computer (CoCo) 2.
 */
export function generateBasic(
  pixelData: Uint8Array,
  width: number,
  height: number,
  pmode: PMode,
  paletteIdx: number
): string {
  // 1. Coordinate scaling
  // PMODE 1: 128x96 -> 256x192 (Double X and Y)
  // PMODE 3: 128x192 -> 256x192 (Double X)
  // PMODE 4: 256x192 -> 256x192 (No change)
  let scaleX = 1;
  let scaleY = 1;
  if (pmode === PMode.PMODE1) {
    scaleX = 2;
    scaleY = 2;
  } else if (pmode === PMode.PMODE3) {
    scaleX = 2;
    scaleY = 1;
  }

  // 2. Color translation for ECB (1-8 scale)
  // Set 1: 1=Green, 2=Yellow, 3=Blue, 4=Red
  // Set 2: 5=Buff, 6=Cyan, 7=Magenta, 8=Orange
  // PMODE 4: 0=Black, 1=Green (Set 1) or 5=Buff (Set 2)
  const getColor = (appIdx: number): number => {
    if (pmode === PMode.PMODE4) {
      if (appIdx === 0) return 0; // Black
      return paletteIdx === 0 ? 1 : 5; // Green or Buff
    }
    // PMODE 1, 3
    if (paletteIdx === 0) {
      // Normal: Green, Red, Yellow, Blue
      const mapping = [1, 4, 2, 3];
      return mapping[appIdx] || 1;
    } else {
      // ALT: Buff, Cyan, Magenta, Orange
      const mapping = [5, 6, 7, 8];
      return mapping[appIdx] || 5;
    }
  };

  // 3. Determine the dominant background color from the border pixels
  const borderColors: { [key: number]: number } = {};
  
  // Top and bottom rows
  for (let x = 0; x < width; x++) {
    const topColor = pixelData[x];
    const bottomColor = pixelData[(height - 1) * width + x];
    borderColors[topColor] = (borderColors[topColor] || 0) + 1;
    borderColors[bottomColor] = (borderColors[bottomColor] || 0) + 1;
  }
  
  // Left and right columns (excluding corners already counted)
  for (let y = 1; y < height - 1; y++) {
    const leftColor = pixelData[y * width];
    const rightColor = pixelData[y * width + (width - 1)];
    borderColors[leftColor] = (borderColors[leftColor] || 0) + 1;
    borderColors[rightColor] = (borderColors[rightColor] || 0) + 1;
  }
  
  let bgAppColor = 0;
  let maxCount = -1;
  for (const color in borderColors) {
    if (borderColors[color] > maxCount) {
      maxCount = borderColors[color];
      bgAppColor = parseInt(color, 10);
    }
  }
  const bgColor = getColor(bgAppColor);

  // 4. Map PMode to CoCo PMODE number
  let cocoPMode = 1;
  if (pmode === PMode.PMODE3) cocoPMode = 3;
  if (pmode === PMode.PMODE4) cocoPMode = 4;

  // 5. Initialize BASIC lines
  const lines: string[] = [];
  let currentLineNumber = 1000;
  
  // Setup screen: PMODE <mode>,1 : SCREEN 1,<set> : PCLS <color>
  // SCREEN 1,0 uses Set 1 (Green/Yellow/Blue/Red)
  // SCREEN 1,1 uses Set 2 (Buff/Cyan/Magenta/Orange)
  lines.push(`${currentLineNumber} PMODE ${cocoPMode},1:SCREEN 1,${paletteIdx}:PCLS ${bgColor}`);
  currentLineNumber += 10;

  // 6. Generate DRAW commands with run-length compression
  let currentDrawCommands: string[] = [];
  let lastX = -1;
  let lastY = -1;
  let lastColor = -1;

  const flushDraw = () => {
    if (currentDrawCommands.length > 0) {
      lines.push(`${currentLineNumber} DRAW "${currentDrawCommands.join('')}"`);
      currentLineNumber += 10;
      currentDrawCommands = [];
      // Reset state for next line to ensure we move to the right spot
      lastX = -1;
      lastY = -1;
      lastColor = -1;
    }
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const appColor = pixelData[y * width + x];
      
      // Skip background color
      if (appColor === bgAppColor) continue;

      const color = getColor(appColor);

      // Find horizontal run length
      let runLength = 1;
      while (x + runLength < width && pixelData[y * width + (x + runLength)] === appColor) {
        runLength++;
      }

      let segment = "";
      const targetX = x * scaleX;
      const targetY = y * scaleY;
      
      // Move if not adjacent to last drawn pixel
      if (targetY !== lastY || targetX !== lastX + 1) {
        segment += `BM${targetX},${targetY}`;
      }
      
      // Change color if needed
      if (color !== lastColor) {
        segment += `C${color}`;
      }
      
      // Draw line (R0 for single point, R(L-1) for line)
      const drawLen = runLength * scaleX - 1;
      if (drawLen > 0) {
        segment += `R${drawLen}`;
      } else {
        segment += "NR0";
      }

      // Check line length limit (approx 100 chars)
      const estimatedLineLength = 15 + currentDrawCommands.join('').length + segment.length;
      if (estimatedLineLength > 100) {
        flushDraw();
        // Re-add movement and color for the new line since state was reset
        segment = `BM${targetX},${targetY}C${color}`;
        if (drawLen > 0) {
          segment += `R${drawLen}`;
        } else {
          segment += "NR0";
        }
      }

      currentDrawCommands.push(segment);
      
      // Update state
      lastX = targetX + drawLen;
      lastY = targetY;
      lastColor = color;
      
      // Skip ahead by run length
      x += runLength - 1;
    }
  }

  flushDraw();
  
  // Final line to hold the image
  lines.push(`${currentLineNumber} GOTO ${currentLineNumber}`);

  return lines.join('\r\n') + '\r\n';
}
