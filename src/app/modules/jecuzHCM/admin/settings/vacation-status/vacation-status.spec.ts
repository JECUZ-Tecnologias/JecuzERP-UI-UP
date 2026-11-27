import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VacationStatus } from './vacation-status';

describe('VacationStatus', () => {
  let component: VacationStatus;
  let fixture: ComponentFixture<VacationStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VacationStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VacationStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
