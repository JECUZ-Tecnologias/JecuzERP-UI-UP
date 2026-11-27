import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollParamItem } from './payroll-param-item';

describe('PayrollParamItem', () => {
  let component: PayrollParamItem;
  let fixture: ComponentFixture<PayrollParamItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollParamItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollParamItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
