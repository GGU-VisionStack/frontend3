import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViolationsService } from '../../services/violations.service';
import { CodeViolation } from '../../models/violation.model';

@Component({
  selector: 'app-violation-details',
  templateUrl: './violation-details.component.html',
  styleUrls: ['./violation-details.component.css']
})
export class ViolationDetailsComponent implements OnInit {
  violation: CodeViolation | undefined;
  selectedImage: string | null = null;
  showToast = false;
  toastMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private violationsService: ViolationsService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      const id = idParam ? Number(idParam) : 101;
      this.violation = this.violationsService.getViolationById(id) || this.violationsService.getViolationById(101);
    });
  }

  printReport(): void {
    window.print();
  }

  downloadPdf(): void {
    this.toastMessage = `Generating and downloading PDF Report for ${this.violation?.pinLabel || 'Violation'}...`;
    this.showToast = true;

    this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js')
      .then(() => {
        const element = document.querySelector('.violation-details-container');
        if (!element) {
          this.toastMessage = 'Error: Violation details element not found.';
          return;
        }

        const opt = {
          margin:       [10, 10, 10, 10],
          filename:     `${this.violation?.pinLabel || 'violation'}-report.pdf`,
          image:        { type: 'jpeg', quality: 0.98 },
          html2canvas:  { scale: 2, useCORS: true, logging: false },
          jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        const actionRow = element.querySelector('.top-bar-row') as HTMLElement;
        if (actionRow) actionRow.style.display = 'none';

        (window as any).html2pdf().set(opt).from(element).save().then(() => {
          if (actionRow) actionRow.style.display = 'flex';
          this.showToast = false;
        }).catch((err: any) => {
          console.error(err);
          if (actionRow) actionRow.style.display = 'flex';
          this.toastMessage = 'Error generating PDF.';
        });
      })
      .catch(err => {
        console.error('Failed to load html2pdf script:', err);
        this.toastMessage = 'Error: Failed to load PDF generator library.';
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

  openZoom(imagePath: string): void {
    this.selectedImage = imagePath;
  }

  closeZoom(): void {
    this.selectedImage = null;
  }

  goBack(): void {
    this.router.navigate(['/violations']);
  }
}
