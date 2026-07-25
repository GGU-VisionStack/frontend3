import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map } from 'rxjs';
import { User } from '../models/user';
import { LoginRequest } from '../models/login-request';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiBaseUrl = 'http://localhost:9091/api/v1';
  private isLoggedIn = false;
  private currentUser: any = {
    id: 1, // Default ID for fallback testing
    name: 'Admin User',
    role: 'Lead Architect',
    email: 'admin@example.com'
  };

  constructor(private http: HttpClient) {
    this.loadSession();
  }

  private loadSession(): void {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        this.isLoggedIn = true;
        this.currentUser = {
          id: parsed.id || null,
          name: parsed.fullName || 'User',
          role: parsed.designation || 'Member',
          email: parsed.emailAddress || '',
          phoneNumber: parsed.phoneNumber || '',
          organization: parsed.organization || '',
          profileImageUrl: parsed.profileImageUrl || ''
        };
      } catch (e) {
        localStorage.removeItem('currentUser');
      }
    }
  }

  private saveSession(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.isLoggedIn = true;
    this.currentUser = {
      id: user.id || null,
      name: user.fullName || 'User',
      role: user.designation || 'Member',
      email: user.emailAddress || '',
      phoneNumber: user.phoneNumber || '',
      organization: user.organization || '',
      profileImageUrl: user.profileImageUrl || ''
    };
  }

  login(request: LoginRequest): Observable<string> {
    return this.http.post(`${this.apiBaseUrl}/login`, request, { responseType: 'text' });
  }

  verifyUser(email: string, mobileNumber: string): Observable<any> {
    return this.http.post<any>('http://localhost:9091/api/auth/verify-user', { email, mobileNumber });
  }

  resetPassword(email: string, mobileNumber: string, newPassword: string): Observable<any> {
    return this.http.post<any>('http://localhost:9091/api/auth/reset-password', { email, mobileNumber, newPassword });
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiBaseUrl}/register`, user).pipe(
      tap(registeredUser => {
        this.saveSession(registeredUser);
      })
    );
  }

  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${this.apiBaseUrl}/email/${email}`).pipe(
      tap(user => {
        this.saveSession(user);
      })
    );
  }

  updateProfile(userId: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiBaseUrl}/${userId}`, user).pipe(
      tap(updatedUser => {
        this.saveSession(updatedUser);
      })
    );
  }

  uploadImage(formData: FormData): Observable<string> {
    return this.http.post('http://localhost:9091/api/image/upload', formData, { responseType: 'text' }).pipe(
      map(url => url.replace(/(?:^")|(?:"$)/g, '').trim())
    );
  }

  logout(): void {
    this.isLoggedIn = false;
    this.currentUser = {
      id: null,
      name: 'Admin User',
      role: 'Lead Architect',
      email: 'admin@example.com'
    };
    localStorage.removeItem('currentUser');
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn;
  }
}

