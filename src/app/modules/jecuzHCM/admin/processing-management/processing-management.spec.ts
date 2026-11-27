import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessingManagement } from './processing-management';

describe('ProcessingManagement', () => {
  let component: ProcessingManagement;
  let fixture: ComponentFixture<ProcessingManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessingManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessingManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
