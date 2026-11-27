import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePayrollAttendance } from './create-payroll-attendance';

describe('CreatePayrollAttendance', () => {
  let component: CreatePayrollAttendance;
  let fixture: ComponentFixture<CreatePayrollAttendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePayrollAttendance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePayrollAttendance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
