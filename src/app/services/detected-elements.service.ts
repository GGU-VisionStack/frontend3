import { Injectable } from '@angular/core';
import { DetectedElementCategory, BoundingBoxOverlay } from '../models/detected-element.model';

@Injectable({
  providedIn: 'root'
})
export class DetectedElementsService {
  // Empty default categories representing state before scan
  private categories: DetectedElementCategory[] = [
    { id: 'cat-walls', type: 'Walls', count: 0, confidence: 0, visible: true, color: '#94a3b8', iconBg: 'rgba(148, 163, 184, 0.1)', iconBorder: 'rgba(148, 163, 184, 0.2)' },
    { id: 'cat-bed', type: 'Bedrooms', count: 0, confidence: 0, visible: true, color: '#a78bfa', iconBg: 'rgba(167, 139, 250, 0.1)', iconBorder: 'rgba(167, 139, 250, 0.2)' },
    { id: 'cat-kit', type: 'Kitchen', count: 0, confidence: 0, visible: true, color: '#60a5fa', iconBg: 'rgba(96, 165, 250, 0.1)', iconBorder: 'rgba(96, 165, 250, 0.2)' },
    { id: 'cat-liv', type: 'Living Area', count: 0, confidence: 0, visible: true, color: '#34d399', iconBg: 'rgba(52, 211, 153, 0.1)', iconBorder: 'rgba(52, 211, 153, 0.2)' },
    { id: 'cat-hall', type: 'Hallway', count: 0, confidence: 0, visible: true, color: '#fbbf24', iconBg: 'rgba(251, 191, 36, 0.1)', iconBorder: 'rgba(251, 191, 36, 0.2)' },
    { id: 'cat-bath', type: 'Bathroom', count: 0, confidence: 0, visible: true, color: '#f87171', iconBg: 'rgba(248, 113, 113, 0.1)', iconBorder: 'rgba(248, 113, 113, 0.2)' },
    { id: 'cat-gar', type: 'Garage/Utility', count: 0, confidence: 0, visible: true, color: '#2dd4bf', iconBg: 'rgba(45, 212, 191, 0.1)', iconBorder: 'rgba(45, 212, 191, 0.2)' },
    { id: 'cat-win-op', type: 'Windows/Openings', count: 0, confidence: 0, visible: true, color: '#3b82f6', iconBg: 'rgba(59, 130, 246, 0.1)', iconBorder: 'rgba(59, 130, 246, 0.2)' }
  ];

  private overlays: BoundingBoxOverlay[] = [];

  private accurateCategories: DetectedElementCategory[] = [
    { id: 'cat-walls', type: 'Walls', count: 1, confidence: 96, visible: true, color: '#94a3b8', iconBg: 'rgba(148, 163, 184, 0.1)', iconBorder: 'rgba(148, 163, 184, 0.2)' },
    { id: 'cat-bed', type: 'Bedrooms', count: 2, confidence: 95, visible: true, color: '#a78bfa', iconBg: 'rgba(167, 139, 250, 0.1)', iconBorder: 'rgba(167, 139, 250, 0.2)' },
    { id: 'cat-kit', type: 'Kitchen', count: 1, confidence: 93, visible: true, color: '#60a5fa', iconBg: 'rgba(96, 165, 250, 0.1)', iconBorder: 'rgba(96, 165, 250, 0.2)' },
    { id: 'cat-liv', type: 'Living Area', count: 1, confidence: 94, visible: true, color: '#34d399', iconBg: 'rgba(52, 211, 153, 0.1)', iconBorder: 'rgba(52, 211, 153, 0.2)' },
    { id: 'cat-hall', type: 'Hallway', count: 2, confidence: 91, visible: true, color: '#fbbf24', iconBg: 'rgba(251, 191, 36, 0.1)', iconBorder: 'rgba(251, 191, 36, 0.2)' },
    { id: 'cat-bath', type: 'Bathroom', count: 1, confidence: 92, visible: true, color: '#f87171', iconBg: 'rgba(248, 113, 113, 0.1)', iconBorder: 'rgba(248, 113, 113, 0.2)' },
    { id: 'cat-gar', type: 'Garage/Utility', count: 2, confidence: 90, visible: true, color: '#2dd4bf', iconBg: 'rgba(45, 212, 191, 0.1)', iconBorder: 'rgba(45, 212, 191, 0.2)' },
    { id: 'cat-win-op', type: 'Windows/Openings', count: 10, confidence: 94, visible: true, color: '#3b82f6', iconBg: 'rgba(59, 130, 246, 0.1)', iconBorder: 'rgba(59, 130, 246, 0.2)' }
  ];

  private accurateOverlays: BoundingBoxOverlay[] = [];

  getCategories(): DetectedElementCategory[] {
    return this.categories;
  }

  getOverlays(): BoundingBoxOverlay[] {
    return this.overlays;
  }

  getAccurateCategories(): DetectedElementCategory[] {
    return this.accurateCategories;
  }

  getAccurateOverlays(): BoundingBoxOverlay[] {
    return this.accurateOverlays;
  }

  setDetectedResults(cats: DetectedElementCategory[], ovs: BoundingBoxOverlay[]) {
    this.categories = cats;
    this.overlays = ovs;
  }

  resetResults() {
    this.categories = [
      { id: 'cat-walls', type: 'Walls', count: 0, confidence: 0, visible: true, color: '#94a3b8', iconBg: 'rgba(148, 163, 184, 0.1)', iconBorder: 'rgba(148, 163, 184, 0.2)' },
      { id: 'cat-bed', type: 'Bedrooms', count: 0, confidence: 0, visible: true, color: '#a78bfa', iconBg: 'rgba(167, 139, 250, 0.1)', iconBorder: 'rgba(167, 139, 250, 0.2)' },
      { id: 'cat-kit', type: 'Kitchen', count: 0, confidence: 0, visible: true, color: '#60a5fa', iconBg: 'rgba(96, 165, 250, 0.1)', iconBorder: 'rgba(96, 165, 250, 0.2)' },
      { id: 'cat-liv', type: 'Living Area', count: 0, confidence: 0, visible: true, color: '#34d399', iconBg: 'rgba(52, 211, 153, 0.1)', iconBorder: 'rgba(52, 211, 153, 0.2)' },
      { id: 'cat-hall', type: 'Hallway', count: 0, confidence: 0, visible: true, color: '#fbbf24', iconBg: 'rgba(251, 191, 36, 0.1)', iconBorder: 'rgba(251, 191, 36, 0.2)' },
      { id: 'cat-bath', type: 'Bathroom', count: 0, confidence: 0, visible: true, color: '#f87171', iconBg: 'rgba(248, 113, 113, 0.1)', iconBorder: 'rgba(248, 113, 113, 0.2)' },
      { id: 'cat-gar', type: 'Garage/Utility', count: 0, confidence: 0, visible: true, color: '#2dd4bf', iconBg: 'rgba(45, 212, 191, 0.1)', iconBorder: 'rgba(45, 212, 191, 0.2)' },
      { id: 'cat-win-op', type: 'Windows/Openings', count: 0, confidence: 0, visible: true, color: '#3b82f6', iconBg: 'rgba(59, 130, 246, 0.1)', iconBorder: 'rgba(59, 130, 246, 0.2)' }
    ];
    this.overlays = [];
  }

  toggleCategoryVisibility(type: string): boolean {
    const found = this.categories.find(c => c.type === type);
    if (found) {
      found.visible = !found.visible;
      return found.visible;
    }
    return false;
  }
}
