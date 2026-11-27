import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVacationStatus } from './create-vacation-status';

describe('CreateVacationStatus', () => {
  let component: CreateVacationStatus;
  let fixture: ComponentFixture<CreateVacationStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVacationStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVacationStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
