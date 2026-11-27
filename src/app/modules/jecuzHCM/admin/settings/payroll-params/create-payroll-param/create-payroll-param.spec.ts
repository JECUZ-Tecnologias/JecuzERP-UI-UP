import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePayrollParam } from './create-payroll-param';

describe('CreatePayrollParam', () => {
  let component: CreatePayrollParam;
  let fixture: ComponentFixture<CreatePayrollParam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePayrollParam]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePayrollParam);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
