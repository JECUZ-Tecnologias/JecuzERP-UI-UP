import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeePayrollForm } from './employee-payroll-form';

describe('EmployeePayrollForm', () => {
  let component: EmployeePayrollForm;
  let fixture: ComponentFixture<EmployeePayrollForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeePayrollForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeePayrollForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
