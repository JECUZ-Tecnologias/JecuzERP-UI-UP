import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeePersonalForm } from './employee-personal-form';

describe('EmployeePersonalForm', () => {
  let component: EmployeePersonalForm;
  let fixture: ComponentFixture<EmployeePersonalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeePersonalForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeePersonalForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
