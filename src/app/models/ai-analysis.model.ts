import { CodeViolation } from './violation.model';

export interface AiAuditRequest {
  projectId: string;
  auditCategory: string;
  floorLevel: string;
  blueprintFileName: string;
}

export interface AiAnalysisResult {
  scanId: string;
  timestamp: string;
  overallScore: number;
  status: 'Compliant' | 'Needs Revisions' | 'Critical Violations Found';
  totalViolations: number;
  violations: CodeViolation[];
}
