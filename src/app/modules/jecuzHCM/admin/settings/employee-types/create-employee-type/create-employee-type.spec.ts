import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEmployeeType } from './create-employee-type';

describe('CreateEmployeeType', () => {
  let component: CreateEmployeeType;
  let fixture: ComponentFixture<CreateEmployeeType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEmployeeType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEmployeeType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
