import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalProjects: number = 0;
  projectsThisMonth: number = 0;
  userId: number | null = null;
  
  // Chart variables
  complianceBreakdown = { overall: 0, compliant: 0, nonCompliant: 0, inReview: 0 };
  stats: any[] = [];
  recentProjects: any[] = [];

  constructor(
    private dashboardService: DashboardService,
    private loginService: LoginService
  ) { }

  ngOnInit() {
    this.userId = this.loginService.getCurrentUser().id;

    if (this.userId) {
      this.loadDashboardData(this.userId);
    }
  }

  loadDashboardData(userId: number) {
    // We will build the stats array dynamically
    const newStats: any[] = [];

    // 1. Total Projects
    this.dashboardService.getProjectCount(userId).subscribe({
      next: (count) => {
        this.totalProjects = count;
        newStats.push({
          title: 'Total Projects',
          value: count,
          iconBg: '#eef2ff',
          iconColor: '#6366f1',
          iconType: 'projects',
          change: 'Active account',
          isPositive: true
        });
        this.updateStats(newStats);
      },
      error: (err) => console.error('Failed to load project count', err)
    });

    // 2. Projects This Month
    this.dashboardService.getCurrentMonthProjects(userId).subscribe({
      next: (count) => {
        this.projectsThisMonth = count;
        newStats.push({
          title: 'Projects This Month',
          value: count,
          iconBg: '#dcfce3',
          iconColor: '#10b981',
          iconType: 'compliant',
          change: 'Recent activity',
          isPositive: true
        });
        this.updateStats(newStats);
      },
      error: (err) => console.error('Failed to load current month count', err)
    });

    // 3. Classification Breakdown
    this.dashboardService.getClassification(userId).subscribe({
      next: (data: any[]) => {
        data.forEach(item => {
          newStats.push({
            title: item[0], // e.g. Commercial
            value: item[1], // Count
            iconBg: '#fef3c7',
            iconColor: '#f59e0b',
            iconType: 'review',
            change: 'Classification',
            isPositive: true
          });
        });
        this.updateStats(newStats);
      },
      error: (err) => console.error('Failed to load classification stats', err)
    });

    // 4. Recent Projects
    this.dashboardService.getRecentProjects(userId).subscribe({
      next: (projects) => {
        this.recentProjects = projects.map(p => ({
          name: p.projectName,
          status: 'In Review' 
        }));
      },
      error: (err) => console.error('Failed to load recent projects', err)
    });

    // Keeping hardcoded compliance breakdown for now as backend doesn't track status
    this.complianceBreakdown = { overall: 72, compliant: 45, nonCompliant: 10, inReview: 8 };
  }

  // Helper to trigger UI update
  updateStats(newStats: any[]) {
    this.stats = [...newStats];
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Compliant':
        return 'badge-green';
      case 'Non-Compliant':
        return 'badge-red';
      case 'In Review':
        return 'badge-amber';
      default:
        return 'badge-gray';
    }
  }
}
