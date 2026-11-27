import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcademicLevel } from './academic-level';

describe('AcademicLevel', () => {
  let component: AcademicLevel;
  let fixture: ComponentFixture<AcademicLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcademicLevel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcademicLevel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
