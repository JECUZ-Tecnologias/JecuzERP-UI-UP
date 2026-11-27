import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxCharge } from './tax-charge';

describe('TaxCharge', () => {
  let component: TaxCharge;
  let fixture: ComponentFixture<TaxCharge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxCharge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaxCharge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
