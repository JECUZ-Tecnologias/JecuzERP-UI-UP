import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateBranchCostCenter } from './create-branch-cost-center';

describe('CreateBranchCostCenter', () => {
  let component: CreateBranchCostCenter;
  let fixture: ComponentFixture<CreateBranchCostCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateBranchCostCenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateBranchCostCenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
