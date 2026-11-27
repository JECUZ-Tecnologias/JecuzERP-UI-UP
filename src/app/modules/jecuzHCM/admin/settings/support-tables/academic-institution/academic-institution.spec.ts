import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcademicInstitution } from './academic-institution';

describe('AcademicInstitution', () => {
  let component: AcademicInstitution;
  let fixture: ComponentFixture<AcademicInstitution>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcademicInstitution]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcademicInstitution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
