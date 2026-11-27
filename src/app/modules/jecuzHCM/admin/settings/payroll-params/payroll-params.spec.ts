import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollParams } from './payroll-params';

describe('PayrollParams', () => {
  let component: PayrollParams;
  let fixture: ComponentFixture<PayrollParams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollParams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollParams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
