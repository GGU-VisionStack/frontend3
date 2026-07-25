import { Injectable } from '@angular/core';
import { CodeViolation } from '../models/violation.model';

@Injectable({
  providedIn: 'root'
})
export class ViolationsService {
  private allViolations: CodeViolation[] = [
    {
      id: 101,
      pinLabel: 'V-101',
      title: 'Minimum Stairwell Width Infraction',
      project: 'Commercial Complex - Sector 42',
      codeSection: 'NBC 2016 - Part 4 (Fire and Life Safety)\nClause 4.2.1.1: The minimum width of staircases shall be 1200 mm.',
      category: 'Fire Safety',
      severity: 'Critical',
      location: 'Staircase 1 - Ground Floor',
      description: 'The stairwell width provided in the building design is less than the minimum required width as per NBC 2016, Part 4, Clause 4.2.1.1. This can impede safe evacuation during emergencies.',
      observedIssue: 'The provided stairwell width is 1000 mm, which is less than the required 1200 mm.',
      aiFix: 'Increase the stairwell width to at least 1200 mm to comply with the code requirements.',
      status: 'Open',
      xPct: 32,
      yPct: 45,
      detectedOn: '14 Jul 2025, 10:15 AM',
      priority: 'High',
      building: 'Commercial Complex - Sector 42',
      floor: 'Ground Floor',
      areaSpace: 'Staircase 1',
      planReference: 'A-101 (Ground Floor Plan)',
      assignedArchitect: 'Arjun Kumar',
      assignedReviewer: 'Meera Nair',
      dueDate: '21 Jul 2025',
      evidenceImages: [
        'assets/evidence-1.svg',
        'assets/evidence-2.svg',
        'assets/evidence-3.svg'
      ],
      activityLog: [
        { date: '14 Jul 2025, 10:15 AM', message: 'Violation automatically detected by AI analysis.' }
      ]
    },
    {
      id: 102,
      pinLabel: 'V2',
      title: 'Wheelchair Door Maneuvering Clearance',
      project: 'Commercial Complex - Sector 42',
      codeSection: 'ADA / ICC A117.1 - Section 404.2.3',
      category: 'Handicap Accessibility',
      severity: 'High',
      location: 'Main Conference Room Door 408',
      description: 'Latch-side pull approach clearance measures 12 inches. ADA guidelines mandate a minimum 18-inch perpendicular clearance beside the door handle for wheelchair turning access.',
      aiFix: 'Relocate light switch box and shift Door 408 frame 6 inches left along Partition Wall 4B.',
      status: 'Action Required',
      xPct: 68,
      yPct: 28
    },
    {
      id: 103,
      pinLabel: 'V3',
      title: 'Inadequate Fire Enclosure Rating for Shaft',
      project: 'Residential Building A - Phase 2',
      codeSection: 'IBC 2024 - Section 713.4',
      category: 'Fire Protection',
      severity: 'Critical',
      location: 'Central Elevator Shaft Level 2-6',
      description: 'Plans indicate 1-hour gypsum board enclosure. Shafts connecting 4 or more stories require a minimum 2-hour fire resistance rating.',
      aiFix: 'Upgrade shaft wall assembly to UL Design U411 (2-hour fire rated masonry/gypsum sandwich).',
      status: 'Action Required',
      xPct: 50,
      yPct: 50
    },
    {
      id: 104,
      pinLabel: 'V4',
      title: 'Maximum Common Path of Egress Travel Exceeded',
      project: 'Hospital Medical Annex Tower',
      codeSection: 'NFPA 101 - Section 18.2.5.3',
      category: 'Life Safety Code',
      severity: 'Moderate',
      location: 'ICU Wing East Corridor 312',
      description: 'Travel distance from corner patient bay to nearest exit access doorway is 112 feet, exceeding the 100-foot hospital limit.',
      aiFix: 'Install double-egress smoke barrier doors midway down Corridor 312.',
      status: 'Under Review',
      xPct: 75,
      yPct: 65
    },
    {
      id: 105,
      pinLabel: 'V5',
      title: 'Handicap Grab Bar Height & Spacing Variance',
      project: 'Metropolitan Shopping Mall',
      codeSection: 'ADA / ICC A117.1 - Section 609.4',
      category: 'Handicap Accessibility',
      severity: 'Moderate',
      location: 'Level 1 Public Restroom C',
      description: 'Rear wall grab bar is mounted at 38 inches AFF. ADA specifications mandate mounting strictly between 33 and 36 inches above finished floor.',
      aiFix: 'Adjust mounting brackets down by 3 inches to hit exactly 35 inches AFF.',
      status: 'Action Required',
      xPct: 40,
      yPct: 80
    },
    {
      id: 106,
      pinLabel: 'V6',
      title: 'Roof Parapet Guardrail Height Deficit',
      project: 'Logistics Park & Warehouse Shed 4',
      codeSection: 'OSHA / IBC Section 1015.3',
      category: 'Fall Protection & Safety',
      severity: 'Critical',
      location: 'West Parapet Edge - Level R',
      description: 'Parapet height measures 34 inches. Roof surfaces accessible for HVAC maintenance require a minimum 42-inch fall protection barrier.',
      aiFix: 'Add galvanized steel guardrail extension mounted to interior parapet coping to achieve 42 inches.',
      status: 'Action Required',
      xPct: 15,
      yPct: 20
    },
    {
      id: 107,
      pinLabel: 'V7',
      title: 'Fire Door Magnetic Hold-Open Missing',
      project: 'Commercial Complex - Sector 42',
      codeSection: 'IBC 2024 - Section 716.2',
      category: 'Fire Protection',
      severity: 'Advisory',
      location: 'Electrical Switchgear Room 401',
      description: 'Drawing notation indicates standard wood door assembly. Electrical rooms rated over 1000A require a 90-minute fire-rated steel door.',
      aiFix: 'Update door schedule note to specify: 90-Min UL Labeled Fire Assembly.',
      status: 'Resolved by AI Note',
      xPct: 22,
      yPct: 78
    }
  ];

  getAllViolations(): CodeViolation[] {
    return this.allViolations;
  }

  getViolationById(id: number): CodeViolation | undefined {
    const v = this.allViolations.find(v => v.id === id);
    if (!v) return undefined;
    return this.enrichViolationDetails(v);
  }

  private enrichViolationDetails(v: CodeViolation): CodeViolation {
    const defaultImages = [
      'assets/evidence-1.svg',
      'assets/evidence-2.svg',
      'assets/evidence-3.svg'
    ];
    
    const defaultActivity = [
      { date: this.fallback(v.detectedOn, '14 Jul 2025, 10:15 AM'), message: 'Violation automatically detected by AI analysis.' }
    ];

    return {
      ...v,
      pinLabel: v.pinLabel.startsWith('V-') ? v.pinLabel : `V-${v.id}`,
      detectedOn: this.fallback(v.detectedOn, '14 Jul 2025, 10:15 AM'),
      observedIssue: this.fallback(v.observedIssue, `Observed discrepancy in ${v.location}: ${v.description}`),
      priority: this.fallback(v.priority, this.getPriorityBySeverity(v.severity)),
      building: this.fallback(v.building, this.fallback(v.project, 'Commercial Complex - Sector 42')),
      floor: this.fallback(v.floor, 'Ground Floor'),
      areaSpace: this.fallback(v.areaSpace, this.fallback(v.location, 'Main Wing Area')),
      planReference: this.fallback(v.planReference, 'A-101 (Ground Floor Plan)'),
      assignedArchitect: this.fallback(v.assignedArchitect, 'Arjun Kumar'),
      assignedReviewer: this.fallback(v.assignedReviewer, 'Meera Nair'),
      dueDate: this.fallback(v.dueDate, '21 Jul 2025'),
      evidenceImages: this.fallback(v.evidenceImages, defaultImages),
      activityLog: this.fallback(v.activityLog, defaultActivity)
    };
  }

  private fallback<T>(value: T | undefined, defaultValue: T): T {
    return value ? value : defaultValue;
  }

  private getPriorityBySeverity(severity?: string): string {
    if (severity === 'Critical') {
      return 'High';
    }
    if (severity === 'High') {
      return 'Medium';
    }
    return 'Standard';
  }

  updateViolationStatus(violationId: number, newStatus: any): CodeViolation | undefined {
    const found = this.allViolations.find(v => v.id === violationId);
    if (found) {
      found.status = newStatus;
    }
    return found;
  }
}
