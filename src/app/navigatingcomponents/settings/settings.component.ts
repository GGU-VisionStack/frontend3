import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { LoginService } from '../../services/login.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  profile: User = {};
  uploadingImage = false;
  successMessage = '';
  errorMessage = '';
  geminiApiKey = '';

  constructor(
    private loginService: LoginService,
    private location: Location
  ) {}

  ngOnInit() {
    this.geminiApiKey = localStorage.getItem('gemini_api_key') || '';
    const curr = this.loginService.getCurrentUser();
    if (curr && curr.email) {
      this.loginService.getUserByEmail(curr.email).subscribe({
        next: (user) => {
          this.profile = user;
        },
        error: (err) => {
          console.error('Failed to load user profile:', err);
          this.profile = {
            id: curr.id,
            fullName: curr.name,
            emailAddress: curr.email,
            phoneNumber: curr.phoneNumber,
            organization: curr.organization,
            designation: curr.role,
            profileImageUrl: curr.profileImageUrl
          };
        }
      });
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.uploadingImage = true;
      this.errorMessage = '';
      this.successMessage = '';
      const formData = new FormData();
      formData.append('file', file);

      this.loginService.uploadImage(formData).subscribe({
        next: (url) => {
          this.profile.profileImageUrl = url;
          this.uploadingImage = false;
        },
        error: (err) => {
          console.error('Failed to upload avatar:', err);
          this.uploadingImage = false;
          this.errorMessage = 'Failed to upload profile image.';
        }
      });
    }
  }

  saveChanges() {
    this.errorMessage = '';
    this.successMessage = '';
    
    if (!this.profile.id) {
      this.errorMessage = 'No active session found.';
      return;
    }

    localStorage.setItem('gemini_api_key', this.geminiApiKey);

    this.loginService.updateProfile(this.profile.id, this.profile).subscribe({
      next: (updatedUser) => {
        this.successMessage = 'Profile and settings updated successfully!';
        this.profile = updatedUser;
      },
      error: (err) => {
        console.error('Failed to save profile changes:', err);
        this.errorMessage = 'Failed to update profile. Email or phone number might be in use.';
      }
    });
  }

  cancel() {
    this.location.back();
  }
}

