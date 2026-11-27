import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollAttendanceType } from './payroll-attendance-type';

describe('PayrollAttendanceType', () => {
  let component: PayrollAttendanceType;
  let fixture: ComponentFixture<PayrollAttendanceType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollAttendanceType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollAttendanceType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
