import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  fullName = '';
  email = '';
  phoneNumber = '';
  organization = '';
  designation = '';
  password = '';
  confirmPassword = '';
  profileImageUrl = '';
  uploadingImage = false;
  errorMessage = '';

  constructor(private loginService: LoginService, private router: Router) {}

  onProfileImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.uploadingImage = true;
      const formData = new FormData();
      formData.append('file', file);

      this.loginService.uploadImage(formData).subscribe({
        next: (url) => {
          this.profileImageUrl = url;
          this.uploadingImage = false;
        },
        error: (err) => {
          console.error('Failed to upload profile image:', err);
          this.uploadingImage = false;
          this.errorMessage = 'Profile image upload failed. Please try again.';
        }
      });
    }
  }

  onRegister() {
    this.errorMessage = '';

    if (!this.fullName || !this.email || !this.phoneNumber || !this.organization || !this.designation || !this.password || !this.confirmPassword) {
      this.errorMessage = 'All fields are required.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Password and Confirm Password do not match.';
      return;
    }

    const newUser: User = {
      fullName: this.fullName,
      emailAddress: this.email,
      phoneNumber: this.phoneNumber,
      organization: this.organization,
      designation: this.designation,
      password: this.password,
      confirmPassword: this.confirmPassword,
      profileImageUrl: this.profileImageUrl
    };

    this.loginService.register(newUser).subscribe({
      next: (user) => {
        console.log('Successfully registered user:', user);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Registration failed:', err);
        if (err.status === 0) {
          this.errorMessage = 'Cannot reach backend server. Please make sure it is running.';
        } else if (err.error && typeof err.error === 'object' && err.error.message) {
          this.errorMessage = err.error.message;
        } else if (err.error && typeof err.error === 'string') {
          this.errorMessage = err.error;
        } else {
          this.errorMessage = 'Registration failed. Email or phone number might already exist.';
        }
      }
    });
  }
}

