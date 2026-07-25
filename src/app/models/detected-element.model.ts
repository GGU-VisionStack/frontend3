export interface DetectedElementCategory {
  id: string;
  type: string;
  count: number;
  confidence: number;
  visible: boolean;
  color: string;
  iconBg: string;
  iconBorder: string;
}

export interface BoundingBoxOverlay {
  id: string;
  category: string;
  label: string;
  xPct?: number;
  yPct?: number;
  widthPct?: number;
  heightPct?: number;
  color: string;
  customStyle?: { [key: string]: string };
}


