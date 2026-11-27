import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchCostCenter } from './branch-cost-center';

describe('BranchCostCenter', () => {
  let component: BranchCostCenter;
  let fixture: ComponentFixture<BranchCostCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BranchCostCenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchCostCenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
