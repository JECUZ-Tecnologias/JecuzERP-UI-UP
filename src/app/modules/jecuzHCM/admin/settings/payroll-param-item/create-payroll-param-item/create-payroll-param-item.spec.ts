import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePayrollParamItem } from './create-payroll-param-item';

describe('CreatePayrollParamItem', () => {
  let component: CreatePayrollParamItem;
  let fixture: ComponentFixture<CreatePayrollParamItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePayrollParamItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatePayrollParamItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
