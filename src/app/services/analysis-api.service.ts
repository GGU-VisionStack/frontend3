import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AIAnalysisDTO {
  id: number;
  blueprintId: number;
  projectId: number;
  analysisStatus: string;
  summary: string;
  confidenceScore: number;
  processingTime: string;
  annotatedBlueprintUrl: string;
  createdAt: string;
}

export interface DetectedElementDTO {
  id: number;
  analysisId: number;
  elementType: string;
  elementName: string;
  location: string;
  confidence: number;
  width: number;
  height: number;
  remarks: string;
}

export interface ViolationDTO {
  id: number;
  analysisId: number;
  ruleCode: string;
  ruleName: string;
  severity: string;
  description: string;
  recommendation: string;
  imageLocation: string;
  status: string;
}

export interface ComplianceReportDTO {
  id: number;
  analysisId: number;
  overallScore: number;
  passedRules: number;
  failedRules: number;
  warningCount: number;
  criticalCount: number;
  reportPdf: string;
  generatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AnalysisApiService {
  private apiBaseUrl = 'http://localhost:9091/api';
  public activeAnalysisId: number | null = null;

  constructor(private http: HttpClient) { }

  startAnalysis(blueprintId: number, projectId: number): Observable<AIAnalysisDTO> {
    return this.http.post<AIAnalysisDTO>(`${this.apiBaseUrl}/analysis/start`, { blueprintId, projectId });
  }

  getAnalysisByBlueprint(blueprintId: number): Observable<AIAnalysisDTO[]> {
    return this.http.get<AIAnalysisDTO[]>(`${this.apiBaseUrl}/analysis/${blueprintId}`);
  }

  getDetectedElements(analysisId: number): Observable<DetectedElementDTO[]> {
    return this.http.get<DetectedElementDTO[]>(`${this.apiBaseUrl}/detected-elements/${analysisId}`);
  }

  getViolations(analysisId: number): Observable<ViolationDTO[]> {
    return this.http.get<ViolationDTO[]>(`${this.apiBaseUrl}/violations/${analysisId}`);
  }

  getReport(analysisId: number): Observable<ComplianceReportDTO> {
    return this.http.get<ComplianceReportDTO>(`${this.apiBaseUrl}/reports/${analysisId}`);
  }
}
