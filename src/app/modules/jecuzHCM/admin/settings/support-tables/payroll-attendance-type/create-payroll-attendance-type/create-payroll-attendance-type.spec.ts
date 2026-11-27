import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePayrollAttendanceType } from './create-payroll-attendance-type';

describe('CreatePayrollAttendanceType', () => {
  let component: CreatePayrollAttendanceType;
  let fixture: ComponentFixture<CreatePayrollAttendanceType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePayrollAttendanceType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePayrollAttendanceType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
