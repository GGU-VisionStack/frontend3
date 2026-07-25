import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { LoginRequest } from '../../models/login-request';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  errorMessage = '';

  constructor(private loginService: LoginService, private router: Router) {}

  onLogin() {
    this.errorMessage = '';
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    const request: LoginRequest = {
      emailAddress: this.email,
      password: this.password
    };

    this.loginService.login(request).subscribe({
      next: (response) => {
        if (response === 'Login Successful') {
          // Fetch user details to save them in session
          this.loginService.getUserByEmail(this.email).subscribe({
            next: () => {
              this.router.navigate(['/dashboard']);
            },
            error: (err) => {
              console.error('Failed to load user details:', err);
              this.errorMessage = 'Login succeeded, but failed to load user details. Please try again.';
            }
          });
        } else {
          this.errorMessage = response || 'Invalid Email or Password';
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        this.errorMessage = 'Invalid Email or Password or server is unreachable.';
      }
    });
  }
}

