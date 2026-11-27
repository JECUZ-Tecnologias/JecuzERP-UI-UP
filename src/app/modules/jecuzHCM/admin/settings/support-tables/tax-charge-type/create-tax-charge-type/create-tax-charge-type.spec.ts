import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTaxChargeType } from './create-tax-charge-type';

describe('CreateTaxChargeType', () => {
  let component: CreateTaxChargeType;
  let fixture: ComponentFixture<CreateTaxChargeType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTaxChargeType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateTaxChargeType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
