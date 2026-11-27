import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAbsenceJustification } from './create-absence-justification';

describe('CreateAbsenceJustification', () => {
  let component: CreateAbsenceJustification;
  let fixture: ComponentFixture<CreateAbsenceJustification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAbsenceJustification]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAbsenceJustification);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
