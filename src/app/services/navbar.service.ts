import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavbarService {
  private menuItems = [
    { name: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { name: 'Projects', route: '/projects', icon: 'folder' },
    { name: 'Upload Blueprint', route: '/upload-blueprint', icon: 'upload' },
    { name: 'AI Analysis', route: '/ai-analysis', icon: 'cpu' },
    { name: 'Detected Elements', route: '/detected-elements', icon: 'layers' },
    { name: 'Reports', route: '/reports', icon: 'document' },
    { name: 'Violations', route: '/violations', icon: 'alert' }
  ];

  getMenuItems() {
    return this.menuItems;
  }
}
