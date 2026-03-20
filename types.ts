
export enum Tool {
  Pencil = 'Pencil',
  LargePencil = 'LargePencil',
  Bucket = 'Bucket',
  Rect = 'Rect',
  Circle = 'Circle',
  Line = 'Line',
  Text = 'Text',
  Copy = 'Copy',
  Paste = 'Paste'
}

export enum PMode {
  PMODE1 = 'PMODE1',
  PMODE3 = 'PMODE3',
  PMODE4 = 'PMODE4',
  CROP = 'CROP'
}

export enum ExportFormat {
  PNG = 'PNG',
  C = 'C',
  ASM = 'ASM',
  BIN = 'BIN',
  BASIC = 'BASIC'
}

export type ColorHex = '#00FF00' | '#FF0000' | '#FFFF00' | '#0000FF';

export interface Point {
  x: number;
  y: number;
}
