import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BlueprintDTO {
  id: number;
  projectId: number;
  projectName: string;
  blueprintFile: string;
  s3Url: string;
  primaryCodeScope: string;
  targetFloor: string;
  uploadedDate: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlueprintApiService {
  private apiBaseUrl = 'http://localhost:9091/api/blueprints';
  public activeBlueprintId: number | null = null;

  constructor(private http: HttpClient) {}

  private getHeaders(userId: number): HttpHeaders {
    return new HttpHeaders({
      'X-User-Id': userId.toString()
    });
  }

  /**
   * Upload blueprint file and store metadata in MySQL database.
   * POST /api/blueprints/upload
   */
  uploadBlueprint(userId: number, file: File, projectId: number, primaryCodeScope: string, targetFloor: string): Observable<BlueprintDTO> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', projectId.toString());
    formData.append('primaryCodeScope', primaryCodeScope);
    formData.append('targetFloor', targetFloor);

    return this.http.post<BlueprintDTO>(`${this.apiBaseUrl}/upload`, formData, {
      headers: this.getHeaders(userId)
    });
  }

  /**
   * Save blueprint metadata directly (used in demo mode).
   * POST /api/blueprints/save
   */
  saveBlueprint(request: {
    projectId: number;
    userId: number;
    targetProjectDirectory: string;
    primaryCodeScope: string;
    targetFloor: string;
    s3Url: string;
    fileName: string;
  }): Observable<any> {
    return this.http.post<any>(`${this.apiBaseUrl}/save`, request);
  }

  /**
   * Fetch all blueprints for the logged in user's projects.
   * GET /api/blueprints
   */
  getBlueprints(userId: number): Observable<BlueprintDTO[]> {
    return this.http.get<BlueprintDTO[]>(this.apiBaseUrl, {
      headers: this.getHeaders(userId)
    });
  }
}
