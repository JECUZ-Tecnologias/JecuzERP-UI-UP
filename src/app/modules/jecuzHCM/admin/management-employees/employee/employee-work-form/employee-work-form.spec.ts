import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeWorkForm } from './employee-work-form';

describe('EmployeeWorkForm', () => {
  let component: EmployeeWorkForm;
  let fixture: ComponentFixture<EmployeeWorkForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeWorkForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeWorkForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
