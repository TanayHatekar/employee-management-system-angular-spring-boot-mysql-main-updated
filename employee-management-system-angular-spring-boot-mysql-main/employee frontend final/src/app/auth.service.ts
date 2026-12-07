
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';

export interface Credentials {
  email: string;
  password: string;
}

export interface Registration extends Credentials {
  fullName: string;
}

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
}

export interface AuthResponse {
  message: string;
  token?: string;
  user?: AuthUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly baseUrl = 'http://localhost:8081/api/auth';

  private currentUserSubject =
    new BehaviorSubject<AuthUser | null>(this.getStoredUser());

  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Register a new employee
  register(input: Registration): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/register`,
      input
    );
  }

  // Admin login
  loginAdmin(input: Credentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/login/admin`,
      input
    ).pipe(
      tap(response => this.storeUser(response))
    );
  }

  // Employee login
  loginEmployee(input: Credentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.baseUrl}/login/employee`,
      input
    ).pipe(
      tap(response => this.storeUser(response))
    );
  }

  // Store JWT and user details
  private storeUser(response: AuthResponse): void {
    if (response.user && response.token) {

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify(response.user)
      );

      localStorage.setItem(
        'authToken',
        response.token
      );

      this.currentUserSubject.next(response.user);
    }
  }

  // Restore user after page refresh
  private getStoredUser(): AuthUser | null {

    const stored = localStorage.getItem('loggedInUser');
    const token = localStorage.getItem('authToken');

    if (!stored || !token) {
      return null;
    }

    try {
      const user = JSON.parse(stored) as AuthUser;

      if (
        !user.id ||
        !user.email ||
        !['ADMIN', 'EMPLOYEE'].includes(user.role)
      ) {
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('authToken');
        return null;
      }

      return user;

    } catch {
      localStorage.removeItem('loggedInUser');
      localStorage.removeItem('authToken');
      return null;
    }
  }

  // Get JWT token
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  // Get current user
  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  // Get current role
  getRole(): string | null {
    return this.getCurrentUser()?.role ?? null;
  }

  // Check login status
  isLoggedIn(): boolean {
    return (
      this.getCurrentUser() !== null &&
      this.getToken() !== null
    );
  }

  // Check Admin role
  isAdmin(): boolean {
    return this.getRole() === 'ADMIN';
  }

  // Check Employee role
  isEmployee(): boolean {
    return this.getRole() === 'EMPLOYEE';
  }

  // Logout
  logout(): void {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('authToken');

    this.currentUserSubject.next(null);
  }
}
