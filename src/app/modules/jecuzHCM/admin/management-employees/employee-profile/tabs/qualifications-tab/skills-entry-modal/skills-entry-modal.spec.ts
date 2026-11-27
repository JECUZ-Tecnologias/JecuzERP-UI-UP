import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsEntryModal } from './skills-entry-modal';

describe('SkillsEntryModal', () => {
  let component: SkillsEntryModal;
  let fixture: ComponentFixture<SkillsEntryModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsEntryModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsEntryModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
