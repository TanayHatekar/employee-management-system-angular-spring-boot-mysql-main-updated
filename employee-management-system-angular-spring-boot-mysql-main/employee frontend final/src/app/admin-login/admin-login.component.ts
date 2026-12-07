
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {

  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login(): void {

    if (this.loading) {
      return;
    }

    this.error = '';
    this.loading = true;

    this.auth.loginAdmin({
      email: this.email.trim(),
      password: this.password
    }).subscribe({

      next: response => {
        this.loading = false;

        if (response.user?.role === 'ADMIN') {
          this.router.navigate(['/home']);
        } else {
          this.auth.logout();
          this.error = 'Admin access is required.';
        }
      },

      error: err => {
        this.loading = false;

        if (err.status === 403) {
          this.error =
            'Access denied. This account is not an administrator.';
        } else if (err.status === 401) {
          this.error = 'Invalid email or password.';
        } else {
          this.error =
            err.error?.message ||
            'Unable to login. Please try again.';
        }
      }

    });
  }
}
