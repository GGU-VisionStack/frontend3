import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

/** Matches the Spring Boot `project` entity exactly */
export interface BackendProject {
  id?: number;
  projectName: string;
  leadArchitect: string;
  buildingClassification: string;
  targetComplianceCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectApiService {
  private apiBaseUrl = 'http://localhost:9091/api/projects';

  constructor(private http: HttpClient) {}

  private getHeaders(userId: number): HttpHeaders {
    return new HttpHeaders({
      'X-User-Id': userId.toString()
    });
  }

  /** GET /api/projects/user/{userId} - fetch projects for a user */
  getUserProjects(userId: number): Observable<BackendProject[]> {
    return this.http.get<BackendProject[]>(`${this.apiBaseUrl}/user/${userId}`);
  }

  /** POST /api/projects - create a new project */
  createProject(userId: number, project: BackendProject): Observable<BackendProject> {
    return this.http.post<BackendProject>(this.apiBaseUrl, project, { headers: this.getHeaders(userId) });
  }

  /** PUT /api/projects/{id} - update an existing project */
  updateProject(id: number, userId: number, project: BackendProject): Observable<BackendProject> {
    return this.http.put<BackendProject>(`${this.apiBaseUrl}/${id}`, project, { headers: this.getHeaders(userId) });
  }

  /** DELETE /api/projects/{id} - delete a project */
  deleteProject(id: number, userId: number): Observable<string> {
    return this.http.delete(`${this.apiBaseUrl}/${id}`, { headers: this.getHeaders(userId), responseType: 'text' });
  }
}
