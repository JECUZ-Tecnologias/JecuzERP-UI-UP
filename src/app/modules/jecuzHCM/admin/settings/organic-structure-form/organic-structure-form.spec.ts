import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganicStructureForm } from './organic-structure-form';

describe('OrganicStructureForm', () => {
  let component: OrganicStructureForm;
  let fixture: ComponentFixture<OrganicStructureForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganicStructureForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganicStructureForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
