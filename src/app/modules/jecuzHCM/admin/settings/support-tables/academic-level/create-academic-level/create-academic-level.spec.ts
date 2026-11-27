import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAcademicLevel } from './create-academic-level';

describe('CreateAcademicLevel', () => {
  let component: CreateAcademicLevel;
  let fixture: ComponentFixture<CreateAcademicLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAcademicLevel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAcademicLevel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
