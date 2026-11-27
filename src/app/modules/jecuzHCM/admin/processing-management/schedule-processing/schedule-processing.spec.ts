import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleProcessing } from './schedule-processing';

describe('ScheduleProcessing', () => {
  let component: ScheduleProcessing;
  let fixture: ComponentFixture<ScheduleProcessing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduleProcessing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScheduleProcessing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
