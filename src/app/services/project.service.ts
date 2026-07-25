import { Injectable } from '@angular/core';
import { Project, ProjectStat, ComplianceBreakdown, RecentProjectSummary } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private stats: ProjectStat[] = [
    { title: 'Total Projects', value: '25', change: '↑ 12% this month', isPositive: true, iconType: 'projects', iconBg: '#eff6ff', iconColor: '#2563eb' },
    { title: 'Compliant Projects', value: '18', change: '↑ 40% this month', isPositive: true, iconType: 'compliant', iconBg: '#ecfdf5', iconColor: '#10b981' },
    { title: 'Total Violations', value: '42', change: '↓ 15% this month', isPositive: false, iconType: 'violations', iconBg: '#fef2f2', iconColor: '#ef4444' },
    { title: 'Projects In Review', value: '3', change: '↑ 15% this month', isPositive: true, iconType: 'review', iconBg: '#fffbeb', iconColor: '#f59e0b' }
  ];

  private complianceBreakdown: ComplianceBreakdown = {
    overall: 72,
    compliant: 18,
    nonCompliant: 4,
    inReview: 3
  };

  private recentProjects: RecentProjectSummary[] = [
    { name: 'Commercial Complex', status: 'Compliant' },
    { name: 'Residential Building A', status: 'Non-Compliant' },
    { name: 'Office Building', status: 'In Review' },
    { name: 'Shopping Mall', status: 'Compliant' },
    { name: 'Industrial Shed', status: 'Non-Compliant' }
  ];

  private allProjects: Project[] = [
    {
      id: 'PRJ-2026-001',
      name: 'Commercial Complex - Sector 42',
      architect: 'Ar. Sarah Jenkins',
      classification: 'Commercial 15-Story',
      codeStandard: 'IBC 2024 / NFPA 101',
      uploaded: '14 Jul 2026',
      score: 94,
      violationsCount: 0,
      status: 'Compliant'
    },
    {
      id: 'PRJ-2026-002',
      name: 'Residential Building A - Phase 2',
      architect: 'Ar. Michael Chang',
      classification: 'Residential Multi-Family',
      codeStandard: 'IBC 2024 / ADA 2010',
      uploaded: '12 Jul 2026',
      score: 42,
      violationsCount: 8,
      status: 'Non-Compliant'
    },
    {
      id: 'PRJ-2026-003',
      name: 'Hospital Medical Annex Tower',
      architect: 'Ar. Elena Rostova',
      classification: 'Healthcare Facility',
      codeStandard: 'NFPA 99 / IBC 2024',
      uploaded: '10 Jul 2026',
      score: 76,
      violationsCount: 3,
      status: 'In Review'
    },
    {
      id: 'PRJ-2026-004',
      name: 'Metropolitan Shopping Mall',
      architect: 'Ar. David Vance',
      classification: 'Commercial Retail Complex',
      codeStandard: 'IBC 2024 / NFPA 101',
      uploaded: '08 Jul 2026',
      score: 98,
      violationsCount: 0,
      status: 'Compliant'
    },
    {
      id: 'PRJ-2026-005',
      name: 'Logistics Park & Warehouse Shed 4',
      architect: 'Ar. Priya Patel',
      classification: 'Industrial Warehouse',
      codeStandard: 'IBC 2024 / OSHA Regs',
      uploaded: '05 Jul 2026',
      score: 35,
      violationsCount: 12,
      status: 'Non-Compliant'
    },
    {
      id: 'PRJ-2026-006',
      name: 'Skyline Corporate Office Block C',
      architect: 'Ar. Marcus Thorne',
      classification: 'Commercial High-Rise',
      codeStandard: 'IBC 2024 / ASHRAE 90.1',
      uploaded: '02 Jul 2026',
      score: 88,
      violationsCount: 2,
      status: 'In Review'
    }
  ];

  getStats(): ProjectStat[] {
    return this.stats;
  }

  getComplianceBreakdown(): ComplianceBreakdown {
    return this.complianceBreakdown;
  }

  getRecentProjects(): RecentProjectSummary[] {
    return this.recentProjects;
  }

  getAllProjects(): Project[] {
    return this.allProjects;
  }

  addProject(project: Project): Project[] {
    this.allProjects.unshift(project);
    return this.allProjects;
  }
}
