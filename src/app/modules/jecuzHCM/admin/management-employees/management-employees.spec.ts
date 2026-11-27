import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagementEmployees } from './management-employees';

describe('ManagementEmployees', () => {
  let component: ManagementEmployees;
  let fixture: ComponentFixture<ManagementEmployees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagementEmployees]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagementEmployees);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
