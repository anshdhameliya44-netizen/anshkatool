
export interface CutRange {
  id: number;
  start: number; // in seconds
  end: number;   // in seconds
}

export interface ProcessedClip {
  name: string;
  url: string; // This would be a blob URL or a server URL in a real app
  size: number; // in bytes
}
