import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private api = 'http://localhost:9091/api/projects';

  constructor(private http: HttpClient) {}

  getProjectCount(userId: number): Observable<number> {
    return this.http.get<number>(`${this.api}/user/${userId}/count`);
  }

  getProjects(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/user/${userId}`);
  }

  getRecentProjects(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/user/${userId}/recent`);
  }

  getClassification(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/user/${userId}/classification`);
  }

  getCurrentMonthProjects(userId: number): Observable<number> {
    return this.http.get<number>(`${this.api}/user/${userId}/current-month`);
  }

}
