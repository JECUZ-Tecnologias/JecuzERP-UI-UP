import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkTab } from './work-tab';

describe('WorkTab', () => {
  let component: WorkTab;
  let fixture: ComponentFixture<WorkTab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkTab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkTab);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
