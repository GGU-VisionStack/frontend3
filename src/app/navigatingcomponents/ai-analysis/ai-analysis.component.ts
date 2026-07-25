import { Component, OnInit } from '@angular/core';
import { AiAnalysisService } from '../../services/ai-analysis.service';
import { CodeViolation } from '../../models/violation.model';
import { ProjectApiService, BackendProject } from '../../services/project-api.service';
import { BlueprintApiService, BlueprintDTO } from '../../services/blueprint-api.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-ai-analysis',
  templateUrl: './ai-analysis.component.html',
  styleUrls: ['./ai-analysis.component.css']
})
export class AiAnalysisComponent implements OnInit {
  selectedPinId = 1;
  filterSeverity = 'All';
  violations: CodeViolation[] = [];

  projects: BackendProject[] = [];
  selectedProjectId: number | null = null;
  blueprints: BlueprintDTO[] = [];
  selectedBlueprint: BlueprintDTO | null = null;

  constructor(
    private aiService: AiAnalysisService,
    private projectApiService: ProjectApiService,
    private blueprintApiService: BlueprintApiService,
    private loginService: LoginService
  ) { }

  ngOnInit() {
    this.violations = this.aiService.getViolations();
    this.loadData();
  }

  loadData() {
    const userId = this.loginService.getCurrentUser().id;
    if (!userId) return;

    this.projectApiService.getUserProjects(userId).subscribe({
      next: (projectsList) => {
        this.projects = projectsList;
        
        this.blueprintApiService.getBlueprints(userId).subscribe({
          next: (blueprintsList) => {
            this.blueprints = blueprintsList;

            const activeId = this.blueprintApiService.activeBlueprintId;
            const foundActive = blueprintsList.find(b => b.id === activeId);

            if (foundActive) {
              this.selectedProjectId = foundActive.projectId;
              this.selectedBlueprint = foundActive;
            } else {
              this.selectedProjectId = null;
              this.selectedBlueprint = null;
            }
          },
          error: (err) => {
            console.error('Failed to load blueprints:', err);
          }
        });
      },
      error: (err) => {
        console.error('Failed to load projects:', err);
      }
    });
  }

  selectLatestBlueprintForProject(projectId: number | null) {
    if (!projectId) {
      this.selectedBlueprint = null;
      return;
    }
    const projectBlueprints = this.blueprints.filter(b => b.projectId === Number(projectId));
    if (projectBlueprints.length > 0) {
      const sorted = [...projectBlueprints].sort((a, b) => b.id - a.id);
      this.selectedBlueprint = sorted[0];
      this.blueprintApiService.activeBlueprintId = this.selectedBlueprint.id;
    } else {
      this.selectedBlueprint = null;
    }
  }

  onProjectChange() {
    this.selectLatestBlueprintForProject(this.selectedProjectId);
  }

  getSelectedProjectName(): string {
    const found = this.projects.find(p => p.id === Number(this.selectedProjectId));
    return found ? found.projectName : 'No project selected';
  }

  selectPin(id: number) {
    this.selectedPinId = id;
  }

  get selectedViolation(): CodeViolation | undefined {
    return this.violations.find(v => v.id === this.selectedPinId) || this.violations[0];
  }

  get filteredViolations(): CodeViolation[] {
    if (this.filterSeverity === 'All') return this.violations;
    return this.violations.filter(v => v.severity === this.filterSeverity);
  }

  setSeverityFilter(sev: string) {
    this.filterSeverity = sev;
  }

  markResolved(violation: CodeViolation) {
    this.aiService.markViolationResolved(violation.id);
  }

  getStatusClass(status: string): string {
    if (!status) return '';
    return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
  }
}
