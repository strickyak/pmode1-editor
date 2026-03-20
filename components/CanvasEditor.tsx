
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Tool, Point, PMode } from '../types';
import { FONTS, getCharBitmap, Font } from '../fonts';

interface Scrap {
  data: Uint8Array;
  w: number;
  h: number;
}

interface CanvasEditorProps {
  pixelData: Uint8Array;
  commitPixels: (data: Uint8Array) => void;
  setPixelsLive: (data: Uint8Array) => void;
  currentTool: Tool;
  currentColorIdx: number;
  width: number;
  height: number;
  zoomX: number;
  zoomY: number;
  palette: string[];
  fontSizeIdx: number;
  scrap: Scrap | null;
  setScrap: (scrap: Scrap) => void;
  currentPMode: PMode;
  fullColorData: ImageData | null;
  onCrop: (croppedData: ImageData) => void;
}

const CanvasEditor: React.FC<CanvasEditorProps> = ({
  pixelData,
  commitPixels,
  setPixelsLive,
  currentTool,
  currentColorIdx,
  width,
  height,
  zoomX,
  zoomY,
  palette,
  fontSizeIdx,
  scrap,
  setScrap,
  currentPMode,
  fullColorData,
  onCrop
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<Point | null>(null);
  const [mousePoint, setMousePoint] = useState<Point>({ x: 0, y: 0 });
  const [inputText, setInputText] = useState("");

  const font = FONTS[fontSizeIdx];

  // Global key listener for text tool
  useEffect(() => {
    if (currentTool !== Tool.Text) {
      if (inputText !== "") setInputText("");
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore modified keys
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Backspace') {
        setInputText(prev => prev.slice(0, -1));
      } else if (e.key.length === 1) {
        // Simple printable ASCII
        const code = e.key.charCodeAt(0);
        if (code >= 32 && code <= 126) {
          setInputText(prev => prev + e.key);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTool, inputText]);

  // Main canvas redraw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    if (currentPMode === PMode.CROP) {
      if (fullColorData) {
        ctx.putImageData(fullColorData, 0, 0);
      } else {
        // Draw a placeholder or empty background
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, width, height);
      }
    } else {
      const imageData = ctx.createImageData(width, height);
      for (let i = 0; i < pixelData.length; i++) {
        const colorHex = palette[pixelData[i]] || palette[0] || '#000000';
        const r = parseInt(colorHex.slice(1, 3), 16);
        const g = parseInt(colorHex.slice(3, 5), 16);
        const b = parseInt(colorHex.slice(5, 7), 16);
        const idx = i * 4;
        imageData.data[idx] = r;
        imageData.data[idx+1] = g;
        imageData.data[idx+2] = b;
        imageData.data[idx+3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);
    }
  }, [pixelData, width, height, palette, currentPMode, fullColorData]);

  // Utility to draw text to a Uint8Array
  const bakeText = useCallback((data: Uint8Array, text: string, x: number, y: number, colorIdx: number, activeFont: Font) => {
    const totalWidth = text.length * (activeFont.width + 1) - 1;
    const startX = Math.round(x - totalWidth / 2);
    const startY = Math.round(y - activeFont.height / 2);

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const bitmap = getCharBitmap(activeFont, char);
      const charOffsetX = startX + i * (activeFont.width + 1);

      for (let row = 0; row < activeFont.height; row++) {
        const bits = bitmap[row];
        for (let col = 0; col < activeFont.width; col++) {
          if ((bits >> (activeFont.width - 1 - col)) & 1) {
            const px = charOffsetX + col;
            const py = startY + row;
            if (px >= 0 && px < width && py >= 0 && py < height) {
              data[py * width + px] = colorIdx;
            }
          }
        }
      }
    }
  }, [width, height]);

  // Refresh overlay (cursor and preview shapes/text/paste/copy)
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const ctx = overlay.getContext('2d');
    if (!ctx) return;

    ctx.setLineDash([]);
    ctx.clearRect(0, 0, width, height);

    if (currentPMode === PMode.CROP && isDrawing && startPoint) {
      const dx = mousePoint.x - startPoint.x;
      const dy = mousePoint.y - startPoint.y;
      
      // Fixed 4:3 aspect ratio (width:height) to match PMODE targets
      const aspect = 4 / 3;
      
      let w = Math.abs(dx);
      let h = w / aspect;
      
      // Adjust sign based on mouse direction
      if (dy < 0) h = -h;
      
      const xMin = Math.min(startPoint.x, startPoint.x + dx);
      const xMax = Math.max(startPoint.x, startPoint.x + dx);
      const yMin = Math.min(startPoint.y, startPoint.y + h);
      const yMax = Math.max(startPoint.y, startPoint.y + h);

      // Only dim and draw marquee if we have a real selection
      if (Math.abs(dx) > 2) {
        // Dim outside more clearly
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        // Top
        ctx.fillRect(0, 0, width, yMin);
        // Bottom
        ctx.fillRect(0, yMax, width, height - yMax);
        // Left
        ctx.fillRect(0, yMin, xMin, yMax - yMin);
        // Right
        ctx.fillRect(xMax, yMin, width - xMax, yMax - yMin);

        // Draw marquee AFTER dimming so it's on top
        ctx.strokeStyle = '#00ff00'; // Bright green
        ctx.lineWidth = Math.max(2, width / 200); // Slightly thicker
        ctx.setLineDash([ctx.lineWidth * 3, ctx.lineWidth * 3]);
        ctx.strokeRect(xMin, yMin, xMax - xMin, yMax - yMin);
      }
      
      return;
    }

    // Helper to draw a pixelated point/line/rect/circle using Canvas API for preview
    const drawPreviewPixel = (x: number, y: number, color: string, alpha: number = 1) => {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fillRect(x, y, 1, 1);
      ctx.globalAlpha = 1;
    };

    // Shape previews
    if (isDrawing && startPoint && currentPMode !== PMode.CROP) {
      const colorHex = palette[currentColorIdx] || palette[0] || '#000000';
      ctx.fillStyle = colorHex;

      if (currentTool === Tool.Line) {
        const x0 = startPoint.x, y0 = startPoint.y;
        const x1 = mousePoint.x, y1 = mousePoint.y;
        const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
        const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
        let err = dx - dy;
        let cx = x0, cy = y0;
        while (true) {
          ctx.fillRect(cx, cy, 1, 1);
          if (cx === x1 && cy === y1) break;
          const e2 = 2 * err;
          if (e2 > -dy) { err -= dy; cx += sx; }
          if (e2 < dx) { err += dx; cy += sy; }
        }
      } else if (currentTool === Tool.Rect) {
        const left = Math.min(startPoint.x, mousePoint.x);
        const top = Math.min(startPoint.y, mousePoint.y);
        const w = Math.abs(mousePoint.x - startPoint.x) + 1;
        const h = Math.abs(mousePoint.y - startPoint.y) + 1;
        ctx.fillRect(left, top, w, 1);
        ctx.fillRect(left, top + h - 1, w, 1);
        ctx.fillRect(left, top, 1, h);
        ctx.fillRect(left + w - 1, top, 1, h);
      } else if (currentTool === Tool.Circle) {
        const xc = startPoint.x, yc = startPoint.y;
        const r = Math.floor(Math.sqrt(Math.pow(mousePoint.x - xc, 2) + Math.pow(mousePoint.y - yc, 2)));
        let x = 0, y = r, d = 3 - 2 * r;
        const plot = (x: number, y: number) => {
          ctx.fillRect(xc + x, yc + y, 1, 1); ctx.fillRect(xc - x, yc + y, 1, 1);
          ctx.fillRect(xc + x, yc - y, 1, 1); ctx.fillRect(xc - x, yc - y, 1, 1);
          ctx.fillRect(xc + y, yc + x, 1, 1); ctx.fillRect(xc - y, yc + x, 1, 1);
          ctx.fillRect(xc + y, yc - x, 1, 1); ctx.fillRect(xc - y, yc - x, 1, 1);
        };
        while (y >= x) { plot(x, y); x++; if (d > 0) { y--; d = d + 4 * (x - y) + 10; } else { d = d + 4 * x + 6; } }
      }
    }

    // Text preview using Canvas API
    if (currentTool === Tool.Text && inputText.length > 0) {
      const totalWidth = inputText.length * (font.width + 1) - 1;
      const startX = Math.round(mousePoint.x - totalWidth / 2);
      const startY = Math.round(mousePoint.y - font.height / 2);
      const colorHex = palette[currentColorIdx] || palette[0] || '#000000';
      ctx.fillStyle = colorHex;

      for (let i = 0; i < inputText.length; i++) {
        const char = inputText[i];
        const bitmap = getCharBitmap(font, char);
        const charOffsetX = startX + i * (font.width + 1);
        for (let row = 0; row < font.height; row++) {
          const bits = bitmap[row];
          for (let col = 0; col < font.width; col++) {
            if ((bits >> (font.width - 1 - col)) & 1) {
              ctx.fillRect(charOffsetX + col, startY + row, 1, 1);
            }
          }
        }
      }
    }

    // Paste preview using Canvas API
    if (currentTool === Tool.Paste && scrap) {
      const startX = Math.round(mousePoint.x - scrap.w / 2);
      const startY = Math.round(mousePoint.y - scrap.h / 2);
      ctx.globalAlpha = 0.7;
      for (let y = 0; y < scrap.h; y++) {
        for (let x = 0; x < scrap.w; x++) {
          const colorIdx = scrap.data[y * scrap.w + x];
          ctx.fillStyle = palette[colorIdx] || palette[0] || '#000000';
          ctx.fillRect(startX + x, startY + y, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    }

    // Copy selection rectangle
    if (currentTool === Tool.Copy && isDrawing && startPoint) {
      const left = Math.min(startPoint.x, mousePoint.x);
      const top = Math.min(startPoint.y, mousePoint.y);
      const right = Math.max(startPoint.x, mousePoint.x);
      const bottom = Math.max(startPoint.y, mousePoint.y);
      
      ctx.strokeStyle = 'rgba(255, 255, 0, 0.8)'; // Semi-transparent yellow
      ctx.setLineDash([2, 2]);
      ctx.strokeRect(left, top, right - left + 1, bottom - top + 1);
      
      // Add a very subtle fill to highlight the selected area
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(left, top, right - left + 1, bottom - top + 1);
    }

  }, [currentTool, inputText, mousePoint, currentColorIdx, font, palette, width, height, scrap, isDrawing, startPoint, currentPMode]);

  const getCanvasPoint = (e: React.MouseEvent | MouseEvent): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / (rect.width / width));
    const y = Math.floor((e.clientY - rect.top) / (rect.height / height));
    return { 
        x: Math.max(0, Math.min(width - 1, x)), 
        y: Math.max(0, Math.min(height - 1, y)) 
    };
  };

  const drawPoint = (data: Uint8Array, x: number, y: number, colorIdx: number, size: number = 1) => {
    if (size === 1) {
      if (x >= 0 && x < width && y >= 0 && y < height) data[y * width + x] = colorIdx;
    } else {
      const offset = Math.floor(size / 2);
      for (let dy = -offset; dy <= offset; dy++) {
        for (let dx = -offset; dx <= offset; dx++) {
          const px = x + dx;
          const py = y + dy;
          if (px >= 0 && px < width && py >= 0 && py < height) {
            data[py * width + px] = colorIdx;
          }
        }
      }
    }
  };

  const drawLine = (data: Uint8Array, x0: number, y0: number, x1: number, y1: number, colorIdx: number, size: number = 1) => {
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    while (true) {
      drawPoint(data, x0, y0, colorIdx, size);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
  };

  const drawRect = (data: Uint8Array, x0: number, y0: number, x1: number, y1: number, colorIdx: number) => {
    const left = Math.min(x0, x1), right = Math.max(x0, x1);
    const top = Math.min(y0, y1), bottom = Math.max(y0, y1);
    for (let x = left; x <= right; x++) { drawPoint(data, x, top, colorIdx); drawPoint(data, x, bottom, colorIdx); }
    for (let y = top; y <= bottom; y++) { drawPoint(data, left, y, colorIdx); drawPoint(data, right, y, colorIdx); }
  };

  const drawCircle = (data: Uint8Array, xc: number, yc: number, x1: number, y1: number, colorIdx: number) => {
    const r = Math.floor(Math.sqrt(Math.pow(x1 - xc, 2) + Math.pow(y1 - yc, 2)));
    let x = 0, y = r, d = 3 - 2 * r;
    const plot = (x: number, y: number) => {
      drawPoint(data, xc + x, yc + y, colorIdx); drawPoint(data, xc - x, yc + y, colorIdx);
      drawPoint(data, xc + x, yc - y, colorIdx); drawPoint(data, xc - x, yc - y, colorIdx);
      drawPoint(data, xc + y, yc + x, colorIdx); drawPoint(data, xc - y, yc + x, colorIdx);
      drawPoint(data, xc + y, yc - x, colorIdx); drawPoint(data, xc - y, yc - x, colorIdx);
    };
    while (y >= x) { plot(x, y); x++; if (d > 0) { y--; d = d + 4 * (x - y) + 10; } else { d = d + 4 * x + 6; } }
  };

  const floodFill = (data: Uint8Array, startX: number, startY: number, newColorIdx: number) => {
    const targetColorIdx = data[startY * width + startX];
    if (targetColorIdx === newColorIdx) return;
    const stack: [number, number][] = [[startX, startY]];
    while (stack.length > 0) {
      const [x, y] = stack.pop()!;
      if (x < 0 || x >= width || y < 0 || y >= height) continue;
      if (data[y * width + x] !== targetColorIdx) continue;
      data[y * width + x] = newColorIdx;
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const pt = getCanvasPoint(e);
    console.log('MouseDown at:', pt, 'Mode:', currentPMode);
    
    if (currentPMode === PMode.CROP) {
      setIsDrawing(true);
      setStartPoint(pt);
      setMousePoint(pt);
      return;
    }

    if (currentTool === Tool.Text) {
      if (inputText.length > 0) {
        const newData = new Uint8Array(pixelData);
        bakeText(newData, inputText, pt.x, pt.y, currentColorIdx, font);
        commitPixels(newData);
        setInputText("");
      }
      return;
    }

    if (currentTool === Tool.Paste) {
      if (scrap) {
        const newData = new Uint8Array(pixelData);
        const startX = Math.round(pt.x - scrap.w / 2);
        const startY = Math.round(pt.y - scrap.h / 2);
        for (let y = 0; y < scrap.h; y++) {
          for (let x = 0; x < scrap.w; x++) {
            const px = startX + x;
            const py = startY + y;
            if (px >= 0 && px < width && py >= 0 && py < height) {
              newData[py * width + px] = scrap.data[y * scrap.w + x];
            }
          }
        }
        commitPixels(newData);
      }
      return;
    }

    setIsDrawing(true);
    setStartPoint(pt);
    
    if (currentTool === Tool.Pencil || currentTool === Tool.LargePencil) {
      const newData = new Uint8Array(pixelData);
      const size = currentTool === Tool.LargePencil ? 3 : 1;
      drawPoint(newData, pt.x, pt.y, currentColorIdx, size);
      // Update state live, but don't commit to history yet
      setPixelsLive(newData);
    } else if (currentTool === Tool.Bucket) {
      const newData = new Uint8Array(pixelData);
      floodFill(newData, pt.x, pt.y, currentColorIdx);
      commitPixels(newData);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const pt = getCanvasPoint(e);
    setMousePoint(pt);

    if (!isDrawing) return;

    if (currentPMode === PMode.CROP) return;

    if (currentTool === Tool.Pencil || currentTool === Tool.LargePencil) {
      const newData = new Uint8Array(pixelData);
      const size = currentTool === Tool.LargePencil ? 3 : 1;
      if (startPoint) drawLine(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx, size);
      setStartPoint(pt);
      // Update state live for feedback
      setPixelsLive(newData);
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    const pt = getCanvasPoint(e);

    if (currentPMode === PMode.CROP && startPoint && fullColorData) {
      const dx = pt.x - startPoint.x;
      const dy = pt.y - startPoint.y;
      const aspect = 4 / 3;
      
      let w = Math.abs(dx);
      let h = w / aspect;
      if (dy < 0) h = -h;

      const x0 = Math.floor(Math.min(startPoint.x, startPoint.x + dx));
      const y0 = Math.floor(Math.min(startPoint.y, startPoint.y + h));
      const cropW = Math.floor(Math.abs(dx));
      const cropH = Math.floor(Math.abs(h));

      // Clear overlay immediately
      const overlay = overlayRef.current;
      if (overlay) {
        const octx = overlay.getContext('2d');
        if (octx) {
          octx.setLineDash([]);
          octx.clearRect(0, 0, width, height);
        }
      }
      
      // Reset drawing state before potentially heavy operation
      setIsDrawing(false);
      setStartPoint(null);

      if (cropW > 5 && cropH > 5) {
        console.log('Completing crop:', { x0, y0, cropW, cropH });
        
        // Ensure the output is always exactly 4:3.
        // We round the width to the nearest multiple of 4 to ensure the height is an integer.
        const outputW = Math.max(Math.round(cropW / 4) * 4, 320);
        const outputH = (outputW * 3) / 4;

        // Create a temporary canvas to perform the crop and scale
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = outputW;
        tempCanvas.height = outputH;
        const tempCtx = tempCanvas.getContext('2d');
        
        if (tempCtx) {
          // Draw the fullColorData to the temp canvas first
          const offscreen = document.createElement('canvas');
          offscreen.width = width;
          offscreen.height = height;
          const offCtx = offscreen.getContext('2d');
          
          if (offCtx) {
            offCtx.putImageData(fullColorData, 0, 0);
            
            // Draw the cropped portion scaled to fit the 4:3 output dimensions
            tempCtx.imageSmoothingEnabled = true;
            tempCtx.imageSmoothingQuality = 'high';
            
            // Use the exact float values for source coordinates to maintain 4:3 perfectly
            const srcX = Math.min(startPoint.x, startPoint.x + dx);
            const srcY = Math.min(startPoint.y, startPoint.y + h);
            const srcW = Math.abs(dx);
            const srcH = Math.abs(h);
            
            tempCtx.drawImage(offscreen, srcX, srcY, srcW, srcH, 0, 0, outputW, outputH);
            
            const newImageData = tempCtx.getImageData(0, 0, outputW, outputH);
            onCrop(newImageData);
          }
        }
      }
      return;
    }

    if (currentTool === Tool.Copy && startPoint) {
      const x1 = Math.min(startPoint.x, pt.x);
      const y1 = Math.min(startPoint.y, pt.y);
      const x2 = Math.max(startPoint.x, pt.x);
      const y2 = Math.max(startPoint.y, pt.y);
      const w = x2 - x1 + 1;
      const h = y2 - y1 + 1;
      
      if (w > 0 && h > 0) {
        const scrapData = new Uint8Array(w * h);
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            scrapData[y * w + x] = pixelData[(y1 + y) * width + (x1 + x)];
          }
        }
        setScrap({ data: scrapData, w, h });
      }
    } else if (currentTool === Tool.Pencil || currentTool === Tool.LargePencil) {
      // Commit the whole stroke to history once
      commitPixels(pixelData);
    // Fix redundant tool type checks to resolve TypeScript 'no overlap' errors.
    // Narrowing from previous blocks means currentTool cannot be Pencil or LargePencil here.
    } else if (currentTool === Tool.Line || currentTool === Tool.Rect || currentTool === Tool.Circle) {
      const newData = new Uint8Array(pixelData);
      if (startPoint) {
        if (currentTool === Tool.Line) drawLine(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
        else if (currentTool === Tool.Rect) drawRect(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
        else if (currentTool === Tool.Circle) drawCircle(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
      }
      commitPixels(newData);
    }

    const overlay = overlayRef.current;
    if (overlay) overlay.getContext('2d')?.clearRect(0, 0, width, height);

    setIsDrawing(false);
    setStartPoint(null);
  };

  const cropZoom = Math.min(1280 / width, 960 / height);
  const canvasStyle = currentPMode === PMode.CROP ? {
    width: `${width * cropZoom}px`,
    height: `${height * cropZoom}px`,
    cursor: 'crosshair',
  } : {
    width: `${width * zoomX}px`,
    height: `${height * zoomY}px`,
    cursor: 'crosshair',
    imageRendering: 'pixelated' as const,
  };

  return (
    <div className="relative shadow-2xl retro-border bg-black overflow-hidden" style={canvasStyle}>
      <canvas ref={canvasRef} width={width} height={height} className="relative z-0 pointer-events-none w-full h-full block" />
      <canvas ref={overlayRef} width={width} height={height} className="absolute inset-0 z-10 pointer-events-none w-full h-full" />
      <div className="absolute inset-0 z-20 w-full h-full pointer-events-auto bg-transparent cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />
    </div>
  );
};

export default CanvasEditor;
