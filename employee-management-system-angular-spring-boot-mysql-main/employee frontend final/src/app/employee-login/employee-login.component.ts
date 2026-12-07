
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-employee-login',
  templateUrl: './employee-login.component.html',
  styleUrls: ['./employee-login.component.css']
})
export class EmployeeLoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login(): void {
    this.error = '';

    if (!this.email.trim() || !this.password) {
      this.error = 'Please enter your email and password.';
      return;
    }

    this.loading = true;

    this.auth.loginEmployee({
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: (response) => {
        this.loading = false;

        if (response.user?.role === 'EMPLOYEE') {
          this.router.navigate(['/home']);
        } else {
          this.auth.logout();
          this.error = 'Employee access only.';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Invalid employee credentials.';
      }
    });
  }
}
