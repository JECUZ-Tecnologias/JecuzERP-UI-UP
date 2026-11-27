import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OvertimeType } from './overtime-type';

describe('OvertimeType', () => {
  let component: OvertimeType;
  let fixture: ComponentFixture<OvertimeType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OvertimeType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OvertimeType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
