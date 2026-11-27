import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualificationEntryModal } from './qualification-entry-modal';

describe('QualificationEntryModal', () => {
  let component: QualificationEntryModal;
  let fixture: ComponentFixture<QualificationEntryModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualificationEntryModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualificationEntryModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
