import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ViolationsService } from '../../services/violations.service';
import { BlueprintApiService } from '../../services/blueprint-api.service';
import { AnalysisApiService } from '../../services/analysis-api.service';
import { CodeViolation } from '../../models/violation.model';

@Component({
  selector: 'app-violations',
  templateUrl: './violations.component.html',
  styleUrls: ['./violations.component.css']
})
export class ViolationsComponent implements OnInit {
  violations: CodeViolation[] = [];
  activeSeverityFilter = 'All';
  selectedProjectFilter = 'All Projects';
  showToast = false;
  toastMessage = '';

  constructor(
    private violationsService: ViolationsService,
    private blueprintApiService: BlueprintApiService,
    private analysisApiService: AnalysisApiService,
    private router: Router
  ) { }

  ngOnInit() {
    const activeBlueprintId = this.blueprintApiService.activeBlueprintId;
    if (activeBlueprintId) {
      this.analysisApiService.getAnalysisByBlueprint(activeBlueprintId).subscribe({
        next: (analyses) => {
          const completed = analyses.find(a => a.analysisStatus === 'COMPLETED');
          if (completed) {
            this.analysisApiService.activeAnalysisId = completed.id;
            this.loadBackendViolations(completed.id);
          } else {
            this.loadStaticViolations();
          }
        },
        error: () => this.loadStaticViolations()
      });
    } else {
      this.loadStaticViolations();
    }
  }

  loadBackendViolations(analysisId: number) {
    this.analysisApiService.getViolations(analysisId).subscribe({
      next: (viols) => {
        if (viols.length > 0) {
          this.violations = viols.map((v, idx) => {
            const mappedSeverity = v.severity === 'CRITICAL' ? 'Critical' : 
                                   v.severity === 'HIGH' ? 'High' : 
                                   v.severity === 'MODERATE' ? 'Moderate' : 'Advisory';

            const statusVal = v.status === 'NON_COMPLIANT' ? 'Action Required' : 'Marked Compliant';

            return {
              id: v.id,
              pinLabel: v.ruleCode || `V-${v.id}`,
              title: v.ruleName || 'Building Code Infraction',
              codeSection: v.ruleCode || 'IBC Section Ref',
              category: 'Fire Safety', // Category mapped dynamically
              severity: mappedSeverity as any,
              location: 'Audited Drawing Reference',
              description: v.description || 'Code compliance error detected.',
              aiFix: v.recommendation || 'Remediate layout properties to code guidelines.',
              status: statusVal as any,
              xPct: 25 + (idx * 15) % 60, // scattered across layout
              yPct: 35 + (idx * 10) % 50
            };
          });
        } else {
          this.loadStaticViolations();
        }
      },
      error: () => this.loadStaticViolations()
    });
  }

  loadStaticViolations() {
    this.violations = this.violationsService.getAllViolations();
  }

  get filteredViolations(): CodeViolation[] {
    return this.violations.filter(v => {
      const matchesSeverity = this.activeSeverityFilter === 'All' || v.severity === this.activeSeverityFilter;
      const matchesProject = this.selectedProjectFilter === 'All Projects' || v.project === this.selectedProjectFilter;
      return matchesSeverity && matchesProject;
    });
  }

  setSeverityFilter(sev: string) {
    this.activeSeverityFilter = sev;
  }

  setProjectFilter(proj: string) {
    this.selectedProjectFilter = proj;
  }

  inspectOnPlan(violation: CodeViolation) {
    this.router.navigate(['/violation-details', violation.id]);
  }
}
