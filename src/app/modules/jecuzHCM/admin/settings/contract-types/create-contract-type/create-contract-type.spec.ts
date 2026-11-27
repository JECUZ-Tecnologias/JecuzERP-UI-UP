import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateContractType } from './create-contract-type';

describe('CreateContractType', () => {
  let component: CreateContractType;
  let fixture: ComponentFixture<CreateContractType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateContractType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateContractType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
