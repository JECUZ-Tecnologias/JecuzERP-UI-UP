import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessingManagementTable } from './processing-management-table';

describe('ProcessingManagementTable', () => {
  let component: ProcessingManagementTable;
  let fixture: ComponentFixture<ProcessingManagementTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessingManagementTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessingManagementTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
