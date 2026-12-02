import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({ selector: 'app-register', templateUrl: './register.component.html', styleUrls: ['./register.component.css'] })
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  confirmation = '';
  message = '';
  error = '';
  constructor(private auth: AuthService, private router: Router) {}

  register(): void {
    this.message = '';
    this.error = '';
    if (this.password !== this.confirmation) { this.error = 'Passwords do not match.'; return; }
    this.auth.register({ fullName: this.fullName.trim(), email: this.email.trim(), password: this.password }).subscribe({
      next: () => { this.message = 'Account created. You can now sign in.'; setTimeout(() => this.router.navigate(['/login']), 900); },
      error: e => this.error = e.error?.message || 'Registration failed. Please try again.'
    });
  }
}
