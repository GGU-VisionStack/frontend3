import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {
  forgotPasswordForm!: FormGroup;
  errorMessage = '';
  successMessage = '';
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.forgotPasswordForm.invalid) {
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const { email, mobileNumber } = this.forgotPasswordForm.value;

    this.loginService.verifyUser(email, mobileNumber).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        if (response && response.success) {
          this.successMessage = 'Verification successful! Redirecting to password reset...';
          setTimeout(() => {
            // Navigate to reset password page and pass the email/phone through state
            this.router.navigate(['/reset-password'], {
              state: { email, mobileNumber }
            });
          }, 1500);
        } else {
          this.errorMessage = response.message || 'Invalid email or mobile number.';
        }
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error(err);
        this.errorMessage = err.error?.message || 'Invalid email or mobile number.';
      }
    });
  }
}
