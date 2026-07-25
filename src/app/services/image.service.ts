import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private apiBaseUrl = 'http://localhost:9091/api/image';

  constructor(private http: HttpClient) {}

  /**
   * Uploads a file to S3 via the Spring Boot ImageController.
   * POST /api/image/upload
   * Returns the S3 URL of the uploaded file as a plain string.
   */
  uploadBlueprint(file: File): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiBaseUrl}/upload`, formData, { responseType: 'text' });
  }
}
