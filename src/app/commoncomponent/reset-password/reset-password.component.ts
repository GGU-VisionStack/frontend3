import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  resetForm!: FormGroup;
  errorMessage = '';
  successMessage = '';
  isSubmitting = false;
  stateData: { email: string; mobileNumber: string } | null = null;



  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.stateData = navigation.extras.state as { email: string; mobileNumber: string };
    }
  }

  ngOnInit(): void {
    // If no state data exists, bounce the user back to the verification page
    if (!this.stateData || !this.stateData.email || !this.stateData.mobileNumber) {
      this.router.navigate(['/forgot-password']);
      return;
    }

    this.resetForm = this.fb.group({
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const newPassword = group.get('newPassword')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      group.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    if (!this.stateData) {
      this.errorMessage = 'Session expired. Please restart the process.';
      return;
    }

    this.isSubmitting = true;
    const { newPassword } = this.resetForm.value;

    this.loginService.resetPassword(this.stateData.email, this.stateData.mobileNumber, newPassword).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        if (response && response.success) {
          this.successMessage = 'Password changed successfully. Redirecting to login...';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        } else {
          this.errorMessage = response.message || 'Password reset failed.';
        }
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error(err);
        this.errorMessage = err.error?.message || 'Failed to reset password. Please try again.';
      }
    });
  }
}
