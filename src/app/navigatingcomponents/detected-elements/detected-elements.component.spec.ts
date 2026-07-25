import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetectedElementsComponent } from './detected-elements.component';

describe('DetectedElementsComponent', () => {
  let component: DetectedElementsComponent;
  let fixture: ComponentFixture<DetectedElementsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetectedElementsComponent]
    });
    fixture = TestBed.createComponent(DetectedElementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
