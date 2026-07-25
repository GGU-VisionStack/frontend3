import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ImageService } from '../../services/image.service';
import { LoginService } from '../../services/login.service';
import { ProjectApiService, BackendProject } from '../../services/project-api.service';
import { BlueprintApiService, BlueprintDTO } from '../../services/blueprint-api.service';

@Component({
  selector: 'app-upload-blueprint',
  templateUrl: './upload-blueprint.component.html',
  styleUrls: ['./upload-blueprint.component.css']
})
export class UploadBlueprintComponent implements OnInit {
  selectedFile: File | null = null;
  fileName = '';
  fileSize = '';
  isUploaded = false;
  isUploading = false;        // true while POSTing to S3
  isScanning = false;
  scanProgress = 0;
  scanStepText = 'Initializing AI Computer Vision Scanner...';
  uploadedFileUrl = '';       // S3 URL returned by the backend
  errorMessage = '';          // upload/server error

  projects: BackendProject[] = [];
  selectedProjectId: number | null = null;
  auditCategory = 'Fire Egress & Life Safety (NFPA 101 / IBC)';
  floorLevel = 'Typical Multi-Story Level (Floors 3-12)';

  constructor(
    private router: Router,
    private imageService: ImageService,
    private loginService: LoginService,
    private projectApiService: ProjectApiService,
    private blueprintApiService: BlueprintApiService
  ) {}

  ngOnInit() {
    this.loadUserProjects();
  }

  loadUserProjects() {
    const userId = this.loginService.getCurrentUser().id;
    if (userId) {
      this.projectApiService.getUserProjects(userId).subscribe({
        next: (projects) => {
          this.projects = projects;
          this.selectedProjectId = null;
        },
        error: (err) => {
          console.error('Failed to load user projects', err);
        }
      });
    }
  }

  onProjectSelectChange() {
    if (this.selectedProjectId === ('+ Create New Project Entry' as any)) {
      this.router.navigate(['/projects']);
    }
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.fileName = file.name;
      this.fileSize = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
      this.isUploaded = true;
      this.errorMessage = '';
      this.uploadedFileUrl = '';
    }
  }

  triggerDemoFile() {
    // Demo mode — no real file to upload; mark as uploaded for UI flow
    this.isUploaded = true;
    this.fileName = 'Architectural_Egress_Plan_Level_4.pdf';
    this.fileSize = '14.8 MB';
    this.selectedFile = null;   // no actual file object
    this.errorMessage = '';
  }

  removeFile() {
    this.selectedFile = null;
    this.isUploaded = false;
    this.isScanning = false;
    this.isUploading = false;
    this.scanProgress = 0;
    this.uploadedFileUrl = '';
    this.errorMessage = '';
  }

  startAiScan() {
    if (!this.isUploaded) return;
    this.errorMessage = '';

    const userId = this.loginService.getCurrentUser().id;
    if (!userId) {
      this.errorMessage = 'Please login to upload blueprints.';
      return;
    }
    if (!this.selectedProjectId) {
      this.errorMessage = 'Please select a project.';
      return;
    }

    if (this.selectedFile) {
      // Real file selected — upload to S3 and save metadata in one request
      this.isUploading = true;
      this.scanStepText = 'Uploading blueprint and saving metadata...';

      this.blueprintApiService.uploadBlueprint(
        userId,
        this.selectedFile,
        Number(this.selectedProjectId),
        this.auditCategory,
        this.floorLevel
      ).subscribe({
        next: (dto: BlueprintDTO) => {
          this.isUploading = false;
          this.uploadedFileUrl = dto.s3Url;
          this.blueprintApiService.activeBlueprintId = dto.id; // Store active blueprint ID
          console.log('Blueprint uploaded and stored:', dto);
          this.runScanAnimation();
        },
        error: (err) => {
          this.isUploading = false;
          console.error('Upload failed:', err);
          if (err.status === 0) {
            this.errorMessage = 'Cannot reach backend server. Please make sure it is running on port 9091.';
          } else {
            this.errorMessage = `Upload failed: ${err.error || err.message || 'Unknown error'}`;
          }
        }
      });
    } else {
      // Demo mode — save demo metadata using /save and go straight to scan animation
      const demoS3Url = 'https://s3.amazonaws.com/architect-blueprints/demo/' + this.fileName;
      this.saveDemoBlueprintMetadata(demoS3Url);
      this.runScanAnimation();
    }
  }

  saveDemoBlueprintMetadata(s3Url: string) {
    const userId = this.loginService.getCurrentUser().id;
    if (!userId) return;

    const selectedProj = this.projects.find(p => p.id === Number(this.selectedProjectId));
    const targetProjectDir = selectedProj ? selectedProj.projectName : 'Unknown Project';

    // Call the legacy save endpoint for demo mode without actual file upload
    const req = {
      projectId: Number(this.selectedProjectId),
      userId: userId,
      targetProjectDirectory: targetProjectDir,
      primaryCodeScope: this.auditCategory,
      targetFloor: this.floorLevel,
      s3Url: s3Url,
      fileName: this.fileName
    };

    this.blueprintApiService.saveBlueprint(req).subscribe({
      next: (res: any) => {
        this.blueprintApiService.activeBlueprintId = res.id; // Store active blueprint ID
        console.log('Demo blueprint saved successfully in database:', res);
      },
      error: (err) => {
        console.error('Failed to save demo blueprint in database:', err);
      }
    });
  }

  private runScanAnimation() {
    this.isScanning = true;
    this.scanProgress = 10;
    this.scanStepText = 'Extracting CAD lines and architectural vector boundaries...';

    setTimeout(() => {
      this.scanProgress = 40;
      this.scanStepText = 'Analyzing stairwell widths and corridor egress dimensions against IBC Section 1011.2...';
    }, 1200);

    setTimeout(() => {
      this.scanProgress = 75;
      this.scanStepText = 'Verifying ADA wheelchair turning radius and fire rated enclosure assemblies...';
    }, 2500);

    setTimeout(() => {
      this.scanProgress = 100;
      this.scanStepText = 'AI Compliance Audit Complete! 3 Minor Violations Detected.';
    }, 3800);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}

