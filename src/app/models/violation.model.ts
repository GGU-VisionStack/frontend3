export interface CodeViolation {
  id: number;
  pinLabel: string;
  title: string;
  project?: string;
  codeSection: string;
  category: string;
  severity: 'Critical' | 'High' | 'Moderate' | 'Advisory';
  location: string;
  description: string;
  aiFix: string;
  status: 'Action Required' | 'Under Review' | 'Resolved by AI Note' | 'Marked Compliant' | 'Open';
  xPct: number;
  yPct: number;
  // Extended fields for Violation Details Page
  detectedOn?: string;
  observedIssue?: string;
  priority?: string;
  building?: string;
  floor?: string;
  areaSpace?: string;
  planReference?: string;
  assignedArchitect?: string;
  assignedReviewer?: string;
  dueDate?: string;
  evidenceImages?: string[];
  activityLog?: { date: string; message: string }[];
}
