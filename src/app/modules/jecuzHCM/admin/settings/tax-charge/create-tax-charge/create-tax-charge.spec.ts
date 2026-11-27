import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTaxCharge } from './create-tax-charge';

describe('CreateTaxCharge', () => {
  let component: CreateTaxCharge;
  let fixture: ComponentFixture<CreateTaxCharge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTaxCharge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateTaxCharge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
