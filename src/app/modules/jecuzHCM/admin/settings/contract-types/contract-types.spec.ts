import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractTypes } from './contract-types';

describe('ContractTypes', () => {
  let component: ContractTypes;
  let fixture: ComponentFixture<ContractTypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContractTypes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContractTypes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
