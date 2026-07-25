import { Injectable } from '@angular/core';
import { CodeViolation } from '../models/violation.model';

@Injectable({
  providedIn: 'root'
})
export class AiAnalysisService {
  private violations: CodeViolation[] = [
    {
      id: 1,
      pinLabel: 'V1',
      title: 'Minimum Stairwell Width Infraction',
      codeSection: 'IBC 2024 - Section 1011.2',
      category: 'Fire Egress & Life Safety',
      severity: 'Critical',
      location: 'Stairwell Tower B - Grid Axis 4-C',
      description: 'Stairwell B measures exactly 36 inches clear width. For commercial occupancy exceeding 50 occupants per floor, the minimum required egress stair width is 44 inches.',
      aiFix: 'Shift masonry interior partition wall 8 inches eastward into Corridor 402 to achieve the mandatory 44-inch clear width without altering exterior load-bearing columns.',
      status: 'Action Required',
      xPct: 32,
      yPct: 45
    },
    {
      id: 2,
      pinLabel: 'V2',
      title: 'Wheelchair Door Maneuvering Clearance',
      codeSection: 'ADA / ICC A117.1 - Section 404.2.3',
      category: 'Handicap Accessibility',
      severity: 'High',
      location: 'Main Conference Room Door 408',
      description: 'Latch-side pull approach clearance measures 12 inches. ADA guidelines mandate a minimum 18-inch perpendicular clearance beside the door handle for wheelchair turning access.',
      aiFix: 'Relocate light switch box and shift Door 408 frame 6 inches to the left along Partition Wall 4B.',
      status: 'Action Required',
      xPct: 68,
      yPct: 28
    },
    {
      id: 3,
      pinLabel: 'V3',
      title: 'Maximum Common Path of Egress Travel',
      codeSection: 'NFPA 101 - Section 36.2.5.3',
      category: 'Life Safety Code',
      severity: 'Moderate',
      location: 'Executive Office Suite 415',
      description: 'Travel distance from corner office desk to the nearest exit access doorway is 88 feet, exceeding the 75-foot limit for non-sprinklered or standard commercial office subdivisions.',
      aiFix: 'Add secondary interconnecting door between Suite 415 and Corridor 405 to reduce maximum dead-end travel path to 42 feet.',
      status: 'Under Review',
      xPct: 80,
      yPct: 70
    },
    {
      id: 4,
      pinLabel: 'V4',
      title: 'Fire Door Rating Specification Missing',
      codeSection: 'IBC 2024 - Section 716.2',
      category: 'Fire Protection',
      severity: 'Advisory',
      location: 'Electrical Switchgear Room 401',
      description: 'Drawing notation indicates standard 20-minute wood door assembly. Electrical rooms rated over 1000A require a minimum 90-minute fire-rated steel door assembly with self-closing hinges.',
      aiFix: 'Update door schedule note for Door 401 to specify: 90-Min UL Labeled Fire Assembly with magnetic hold-open linked to smoke detection system.',
      status: 'Resolved by AI Note',
      xPct: 22,
      yPct: 78
    }
  ];

  getViolations(): CodeViolation[] {
    return this.violations;
  }

  markViolationResolved(id: number): CodeViolation | undefined {
    const found = this.violations.find(v => v.id === id);
    if (found) {
      found.status = 'Marked Compliant';
    }
    return found;
  }
}
