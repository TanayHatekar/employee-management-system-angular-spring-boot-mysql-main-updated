import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Credentials { email: string; password: string; }
export interface Registration extends Credentials { fullName: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = 'http://localhost:8081/api/auth';
  constructor(private http: HttpClient) {}
  register(input: Registration): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/register`, input);
  }
  login(input: Credentials): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/login`, input);
  }
}
