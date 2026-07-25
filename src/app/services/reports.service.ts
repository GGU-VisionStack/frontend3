import { Injectable } from '@angular/core';
import { AuditReport, ComplianceDashboardData } from '../models/report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {
  private reports: AuditReport[] = [
    {
      id: 'REP-2026-881',
      title: 'Official IBC 2024 Compliance Certificate',
      project: 'Commercial Complex - Phase 1',
      codeStandard: 'International Building Code 2024',
      generatedDate: '14 Jul 2026 • 10:45 AM',
      author: 'AI Computer Vision Engine + Lead Auditor',
      format: 'PDF Document (Signed & Stamped)',
      size: '4.8 MB',
      status: 'Certified Compliant'
    },
    {
      id: 'REP-2026-882',
      title: 'Fire Egress & Life Safety Infraction Memo',
      project: 'Residential Building A - Phase 2',
      codeStandard: 'NFPA 101 Life Safety Code',
      generatedDate: '12 Jul 2026 • 04:15 PM',
      author: 'Ar. Michael Chang',
      format: 'PDF Audit Package',
      size: '6.2 MB',
      status: 'Action Required'
    },
    {
      id: 'REP-2026-883',
      title: 'Healthcare Facility Code Review Dossier',
      project: 'Hospital Medical Annex Tower',
      codeStandard: 'NFPA 99 / IBC Healthcare Chapter 4',
      generatedDate: '10 Jul 2026 • 11:20 AM',
      author: 'AI Computer Vision Engine',
      format: 'PDF + CAD Overlay',
      size: '12.4 MB',
      status: 'Pending Municipal Review'
    },
    {
      id: 'REP-2026-884',
      title: 'ADA Handicap Accessibility Inspection Log',
      project: 'Metropolitan Shopping Mall',
      codeStandard: 'ICC A117.1 Accessible Buildings',
      generatedDate: '08 Jul 2026 • 02:30 PM',
      author: 'Ar. David Vance',
      format: 'PDF Spreadsheet Summary',
      size: '3.1 MB',
      status: 'Certified Compliant'
    },
    {
      id: 'REP-2026-885',
      title: 'Structural Wall Thickness Analysis Report',
      project: 'Logistics Park & Warehouse Shed 4',
      codeStandard: 'OSHA / IBC Industrial Standard',
      generatedDate: '05 Jul 2026 • 09:10 AM',
      author: 'Lead Structural Auditor',
      format: 'PDF Document',
      size: '5.6 MB',
      status: 'Action Required'
    }
  ];

  private dashboardDataMap: { [key: string]: ComplianceDashboardData } = {
    'Commercial Complex - Phase 1': {
      projectName: 'Commercial Complex - Phase 1',
      blueprintFile: 'ground_floor_plan.pdf',
      analysisDate: '14 Jul 2025, 10:45 AM',
      overallStatus: 'Non-Compliant',
      overallScore: 56,
      totalViolations: 12,
      majorViolations: 5,
      minorViolations: 7,
      compliantItems: 28,
      categories: [
        { categoryName: 'Fire Safety', requiredCount: 20, compliantCount: 12, nonCompliantCount: 8, compliancePercentage: 60, color: '#ef4444', donutPercentage: 40 },
        { categoryName: 'Structural Safety', requiredCount: 15, compliantCount: 10, nonCompliantCount: 5, compliancePercentage: 67, color: '#f97316', donutPercentage: 25 },
        { categoryName: 'Accessibility', requiredCount: 10, compliantCount: 6, nonCompliantCount: 4, compliancePercentage: 60, color: '#eab308', donutPercentage: 20 },
        { categoryName: 'Environmental', requiredCount: 10, compliantCount: 7, nonCompliantCount: 3, compliancePercentage: 70, color: '#10b981', donutPercentage: 15 }
      ],
      summaryText: 'The building is partially compliant with the applicable building codes. Major violations were found in Fire Safety and Structural Safety categories. Addressing these issues is required to achieve full compliance.',
      recommendedActions: [
        'Provide minimum required width for staircases as per NBC guidelines.',
        'Ensure fire exits are provided on all required floors.',
        'Improve column spacing in the parking area.',
        'Ensure accessible ramps at all main entrances.'
      ]
    },
    'Residential Building A - Phase 2': {
      projectName: 'Residential Building A - Phase 2',
      blueprintFile: 'residential_level2_layout.pdf',
      analysisDate: '12 Jul 2025, 04:15 PM',
      overallStatus: 'Non-Compliant',
      overallScore: 68,
      totalViolations: 8,
      majorViolations: 3,
      minorViolations: 5,
      compliantItems: 34,
      categories: [
        { categoryName: 'Fire Safety', requiredCount: 18, compliantCount: 13, nonCompliantCount: 5, compliancePercentage: 72, color: '#ef4444', donutPercentage: 35 },
        { categoryName: 'Structural Safety', requiredCount: 14, compliantCount: 11, nonCompliantCount: 3, compliancePercentage: 78, color: '#f97316', donutPercentage: 28 },
        { categoryName: 'Accessibility', requiredCount: 12, compliantCount: 8, nonCompliantCount: 4, compliancePercentage: 67, color: '#eab308', donutPercentage: 22 },
        { categoryName: 'Environmental', requiredCount: 8, compliantCount: 6, nonCompliantCount: 2, compliancePercentage: 75, color: '#10b981', donutPercentage: 15 }
      ],
      summaryText: 'Residential tower exhibits moderate compliance with code standards. Key adjustments needed in egress corridor widths and balcony railing heights.',
      recommendedActions: [
        'Widen Level 2 central corridor to achieve mandatory 44-inch egress clearance.',
        'Upgrade stairwell enclosure fire rating from 1-hour to 2-hour assembly.',
        'Install ADA compliant grab bars in all common area restrooms.'
      ]
    }
  };

  getReports(): AuditReport[] {
    return this.reports;
  }

  getDashboardData(projectName: string = 'Commercial Complex - Phase 1'): ComplianceDashboardData {
    return this.dashboardDataMap[projectName] || this.dashboardDataMap['Commercial Complex - Phase 1'];
  }
}
