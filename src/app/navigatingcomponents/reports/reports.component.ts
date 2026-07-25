import { Component, OnInit } from '@angular/core';
import { ReportsService } from '../../services/reports.service';
import { AnalysisApiService } from '../../services/analysis-api.service';
import { AuditReport, ComplianceDashboardData } from '../../models/report.model';
import { ProjectApiService, BackendProject } from '../../services/project-api.service';
import { BlueprintApiService, BlueprintDTO } from '../../services/blueprint-api.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  projects: BackendProject[] = [];
  selectedProjectId: number | null = null;
  blueprints: BlueprintDTO[] = [];
  selectedBlueprint: BlueprintDTO | null = null;

  dashboardData!: ComplianceDashboardData;
  showToast = false;
  toastMessage = '';
  reports: AuditReport[] = [];

  constructor(
    private reportsService: ReportsService,
    private analysisApiService: AnalysisApiService,
    private projectApiService: ProjectApiService,
    private blueprintApiService: BlueprintApiService,
    private loginService: LoginService
  ) { }

  ngOnInit() {
    this.reports = this.reportsService.getReports();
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
            }
            this.loadDashboard();
          },
          error: (err) => {
            console.error('Failed to load blueprints:', err);
            this.selectedProjectId = null;
            this.loadDashboard();
          }
        });
      },
      error: (err) => {
        console.error('Failed to load projects:', err);
      }
    });
  }

  loadDashboard() {
    const selectedProj = this.projects.find(p => p.id === Number(this.selectedProjectId));
    const projName = selectedProj ? selectedProj.projectName : 'Commercial Complex - Phase 1';
    
    // Fetch static template metrics matching project name, or default if not found
    this.dashboardData = this.reportsService.getDashboardData(projName) || this.reportsService.getDashboardData('Commercial Complex - Phase 1');

    // Find blueprints for current project
    if (this.selectedProjectId) {
      const projectBlueprints = this.blueprints.filter(b => b.projectId === Number(this.selectedProjectId));
      if (projectBlueprints.length > 0) {
        const sorted = [...projectBlueprints].sort((a, b) => b.id - a.id);
        this.selectedBlueprint = sorted[0];
      } else {
        this.selectedBlueprint = null;
      }
    } else {
      this.selectedBlueprint = null;
    }

    // Override details from database if blueprint is available
    if (this.selectedBlueprint) {
      this.dashboardData.projectName = projName;
      this.dashboardData.blueprintFile = this.selectedBlueprint.blueprintFile;
      this.dashboardData.analysisDate = this.formatDate(this.selectedBlueprint.uploadedDate);
      this.dashboardData.overallStatus = this.selectedBlueprint.status === 'COMPLETED' ? 'Compliant' : 'Non-Compliant';

      // Check if there is an active analysis in the backend to override metrics dynamically
      this.analysisApiService.getAnalysisByBlueprint(this.selectedBlueprint.id).subscribe({
        next: (analyses) => {
          const completed = analyses.find(a => a.analysisStatus === 'COMPLETED');
          if (completed) {
            this.analysisApiService.getReport(completed.id).subscribe({
              next: (rep) => {
                this.dashboardData.overallScore = Math.round(rep.overallScore);
                this.dashboardData.totalViolations = rep.criticalCount + rep.warningCount;
                this.dashboardData.majorViolations = rep.criticalCount;
                this.dashboardData.minorViolations = rep.warningCount;
                this.dashboardData.compliantItems = rep.passedRules;
                this.dashboardData.overallStatus = rep.failedRules > 0 ? 'Non-Compliant' : 'Compliant';
                
                if (completed.summary) {
                  this.dashboardData.summaryText = completed.summary;
                }
              }
            });
          }
        }
      });
    } else {
      this.dashboardData.projectName = projName;
      this.dashboardData.blueprintFile = 'No file uploaded';
      this.dashboardData.analysisDate = 'N/A';
      this.dashboardData.overallStatus = 'Review Required';
    }
  }

  onProjectChange() {
    this.loadDashboard();
  }

  get filteredReports(): AuditReport[] {
    const selectedProj = this.projects.find(p => p.id === Number(this.selectedProjectId));
    const projName = selectedProj ? selectedProj.projectName : '';
    if (!projName || projName.includes('Phase 1')) {
      return this.reports;
    }
    return this.reports.filter(r => r.project === projName || r.project.includes('Phase 1'));
  }

  downloadPDF() {
    this.showNotification(`Generating & Downloading "${this.dashboardData.projectName}" Official PDF Report...`);
    this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js')
      .then(() => {
        const element = document.querySelector('.reports-page');
        if (!element) return;

        const opt = {
          margin:       [10, 10, 10, 10],
          filename:     `${this.dashboardData.projectName.replace(/\s+/g, '_')}_report.pdf`,
          image:        { type: 'jpeg', quality: 0.98 },
          html2canvas:  { scale: 2, useCORS: true, logging: false },
          jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        const switcher = element.querySelector('.page-top-switcher') as HTMLElement;
        const reportCardActions = element.querySelector('.report-card-actions') as HTMLElement;
        
        if (switcher) switcher.style.display = 'none';
        if (reportCardActions) reportCardActions.style.display = 'none';

        (window as any).html2pdf().set(opt).from(element).save().then(() => {
          if (switcher) switcher.style.display = 'flex';
          if (reportCardActions) reportCardActions.style.display = 'flex';
        }).catch((err: any) => {
          console.error(err);
          if (switcher) switcher.style.display = 'flex';
          if (reportCardActions) reportCardActions.style.display = 'flex';
        });
      });
  }

  loadScript(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).html2pdf) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = url;
      script.type = 'text/javascript';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = (err) => reject(err);
      document.body.appendChild(script);
    });
  }

  downloadDOCX() {
    this.showNotification(`Exporting "${this.dashboardData.projectName}" Compliance Dossier as DOCX...`);
  }

  shareReport() {
    this.showNotification(`Secure sharing link generated for "${this.dashboardData.projectName}". Copied to clipboard!`);
  }

  downloadTableReport(report: AuditReport) {
    this.showNotification(`Downloading "${report.title}" (${report.size})...`);
  }

  sendToMunicipality(report: AuditReport) {
    this.showNotification(`Successfully submitted "${report.id}" to Municipal E-Permitting Portal!`);
  }

  getGaugeDasharray(score: number): string {
    const arcLength = 238.761;
    const clamped = Math.max(0, Math.min(100, score));
    const filled = arcLength * (clamped / 100);
    return `${filled} ${arcLength}`;
  }

  getNeedleTransform(score: number): string {
    const clamped = Math.max(0, Math.min(100, score));
    const angle = (clamped * 1.8) - 90;
    return `rotate(${angle} 100 100)`;
  }

  private showNotification(msg: string) {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3800);
  }

  formatDate(dateStr: string | undefined): string {
    if (!dateStr) return 'N/A';
    try {
      const date = new Date(dateStr);
      const day = date.getDate();
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const month = monthNames[date.getMonth()];
      const year = date.getFullYear();
      
      let hours = date.getHours();
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      
      return `${day} ${month} ${year}, ${hours}:${minutes} ${ampm}`;
    } catch (e) {
      return dateStr;
    }
  }
}
