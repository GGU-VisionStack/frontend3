import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectApiService, BackendProject } from '../../services/project-api.service';
import { LoginService } from '../../services/login.service';

/** UI-facing project shape used by the template */
export interface ProjectView {
  id: number;
  sequenceId: number;
  name: string;
  architect: string;
  classification: string;
  codeStandard: string;
  uploaded: string;
  score: number;
  status: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  activeFilter = 'All';
  searchQuery = '';
  showNewModal = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  projects: ProjectView[] = [];

  newProject = {
    name: '',
    architect: '',
    classification: 'Commercial Multi-Story',
    codeStandard: 'IBC 2024'
  };

  constructor(
    private projectApiService: ProjectApiService, 
    private router: Router,
    private loginService: LoginService
  ) {}

  ngOnInit() {
    this.loadProjects();
  }

  /** Fetch all projects from the backend and map to ProjectView */
  loadProjects() {
    this.isLoading = true;
    this.errorMessage = '';
    const userId = this.loginService.getCurrentUser().id;
    if (!userId) {
      this.errorMessage = 'Please login to view projects.';
      this.isLoading = false;
      return;
    }

    this.projectApiService.getUserProjects(userId).subscribe({
      next: (backendProjects: BackendProject[]) => {
        const sorted = [...backendProjects].sort((a, b) => (a.id || 0) - (b.id || 0));
        this.projects = sorted.map((p, index) => this.toView(p, index + 1));
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 0) {
          this.errorMessage = 'Cannot reach backend server. Please make sure it is running on port 9091.';
        } else {
          this.errorMessage = 'Failed to load projects from server.';
        }
        console.error('Error loading projects:', err);
      }
    });
  }

  /** Map backend project entity → frontend ProjectView */
  private toView(p: BackendProject, sequenceId: number): ProjectView {
    return {
      id: p.id!,
      sequenceId: sequenceId,
      name: p.projectName,
      architect: p.leadArchitect,
      classification: p.buildingClassification,
      codeStandard: p.targetComplianceCode,
      uploaded: 'Just Now',
      score: 100,
      status: 'In Review'
    };
  }

  get filteredProjects(): ProjectView[] {
    return this.projects.filter(p => {
      const matchesSearch = !this.searchQuery ||
        p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.architect.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        String(p.sequenceId).includes(this.searchQuery);
      return matchesSearch;
    });
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
  }

  openNewProjectModal() {
    this.showNewModal = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  closeNewProjectModal() {
    this.showNewModal = false;
    this.newProject = { name: '', architect: '', classification: 'Commercial Multi-Story', codeStandard: 'IBC 2024' };
  }

  /** POST new project to backend, then reload list */
  createProject() {
    if (!this.newProject.name || !this.newProject.architect) {
      this.errorMessage = 'Project Name and Lead Architect are required.';
      return;
    }
    this.errorMessage = '';

    const payload: BackendProject = {
      projectName: this.newProject.name,
      leadArchitect: this.newProject.architect,
      buildingClassification: this.newProject.classification,
      targetComplianceCode: this.newProject.codeStandard
    };

    const userId = this.loginService.getCurrentUser().id;

    this.projectApiService.createProject(userId, payload).subscribe({
      next: (created) => {
        const newProj = this.toView(created, this.projects.length + 1);
        this.projects.push(newProj);
        this.successMessage = `Project "${created.projectName}" created successfully!`;
        this.closeNewProjectModal();
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: (err) => {
        console.error('Create project failed:', err);
        this.errorMessage = err.status === 0
          ? 'Cannot reach backend server. Please make sure it is running.'
          : 'Failed to create project. Please try again.';
      }
    });
  }

  /** DELETE project from backend, then remove from list */
  deleteProject(id: number) {
    if (!confirm('Are you sure you want to delete this project?')) return;
    const userId = this.loginService.getCurrentUser().id;
    this.projectApiService.deleteProject(id, userId).subscribe({
      next: () => {
        this.projects = this.projects.filter(p => p.id !== id);
        this.projects.forEach((p, index) => p.sequenceId = index + 1);
        this.successMessage = 'Project deleted successfully.';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Delete failed:', err);
        this.errorMessage = 'Failed to delete project.';
      }
    });
  }

  goToUpload() {
    this.router.navigate(['/upload-blueprint']);
  }
}
