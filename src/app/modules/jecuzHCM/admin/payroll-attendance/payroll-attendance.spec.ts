import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollAttendance } from './payroll-attendance';

describe('PayrollAttendance', () => {
  let component: PayrollAttendance;
  let fixture: ComponentFixture<PayrollAttendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollAttendance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollAttendance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
