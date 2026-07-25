import { Injectable } from '@angular/core';

export interface UserProfile {
  fullName: string;
  email: string;
  phoneNumber: string;
  organization: string;
  designation: string;
  profilePictureUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {
  private profile: UserProfile = {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phoneNumber: '+1 (555) 123-4567',
    organization: 'Acme Corp',
    designation: 'Senior Engineer',
    profilePictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  };

  getProfile(): UserProfile {
    return { ...this.profile };
  }

  updateProfile(profile: UserProfile): void {
    this.profile = { ...profile };
  }
}
