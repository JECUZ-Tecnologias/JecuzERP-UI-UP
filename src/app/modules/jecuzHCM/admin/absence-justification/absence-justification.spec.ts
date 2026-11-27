import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceJustification } from './absence-justification';

describe('AbsenceJustification', () => {
  let component: AbsenceJustification;
  let fixture: ComponentFixture<AbsenceJustification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbsenceJustification]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbsenceJustification);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
