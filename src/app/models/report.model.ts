export interface AuditReport {
  id: string;
  title: string;
  project: string;
  codeStandard: string;
  generatedDate: string;
  author: string;
  format: string;
  size: string;
  status: 'Certified Compliant' | 'Action Required' | 'Pending Municipal Review';
}

export interface CategoryCompliance {
  categoryName: string;
  requiredCount: number;
  compliantCount: number;
  nonCompliantCount: number;
  compliancePercentage: number;
  color: string;
  donutPercentage: number;
}

export interface ComplianceDashboardData {
  projectName: string;
  blueprintFile: string;
  analysisDate: string;
  overallStatus: 'Compliant' | 'Non-Compliant' | 'Review Required';
  overallScore: number;
  totalViolations: number;
  majorViolations: number;
  minorViolations: number;
  compliantItems: number;
  categories: CategoryCompliance[];
  summaryText: string;
  recommendedActions: string[];
}
