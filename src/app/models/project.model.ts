export interface ProjectStat {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  iconType: string;
  iconBg: string;
  iconColor: string;
}

export interface ComplianceBreakdown {
  overall: number;
  compliant: number;
  nonCompliant: number;
  inReview: number;
}

export interface RecentProjectSummary {
  name: string;
  status: 'Compliant' | 'Non-Compliant' | 'In Review';
}

export interface Project {
  id: string;
  name: string;
  architect: string;
  classification: string;
  codeStandard: string;
  uploaded: string;
  score: number;
  violationsCount: number;
  status: 'Compliant' | 'Non-Compliant' | 'In Review';
}
