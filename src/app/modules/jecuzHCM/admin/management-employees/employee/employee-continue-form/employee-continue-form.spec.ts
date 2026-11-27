import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeContinueForm } from './employee-continue-form';

describe('EmployeeContinueForm', () => {
  let component: EmployeeContinueForm;
  let fixture: ComponentFixture<EmployeeContinueForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeContinueForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeContinueForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
