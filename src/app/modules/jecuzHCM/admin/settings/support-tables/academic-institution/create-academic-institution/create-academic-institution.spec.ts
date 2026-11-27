import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAcademicInstitution } from './create-academic-institution';

describe('CreateAcademicInstitution', () => {
  let component: CreateAcademicInstitution;
  let fixture: ComponentFixture<CreateAcademicInstitution>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAcademicInstitution]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAcademicInstitution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
