import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeTypes } from './employee-types';

describe('EmployeeTypes', () => {
  let component: EmployeeTypes;
  let fixture: ComponentFixture<EmployeeTypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeTypes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeTypes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
