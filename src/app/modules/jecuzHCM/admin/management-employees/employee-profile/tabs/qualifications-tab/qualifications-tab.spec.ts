import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualificationsTab } from './qualifications-tab';

describe('QualificationsTab', () => {
  let component: QualificationsTab;
  let fixture: ComponentFixture<QualificationsTab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualificationsTab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualificationsTab);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
