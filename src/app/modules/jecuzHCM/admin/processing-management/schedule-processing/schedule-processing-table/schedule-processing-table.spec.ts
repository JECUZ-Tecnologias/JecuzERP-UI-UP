import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleProcessingTable } from './schedule-processing-table';

describe('ScheduleProcessingTable', () => {
  let component: ScheduleProcessingTable;
  let fixture: ComponentFixture<ScheduleProcessingTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduleProcessingTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScheduleProcessingTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
