import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganicStructureList } from './organic-structure-list';

describe('OrganicStructureList', () => {
  let component: OrganicStructureList;
  let fixture: ComponentFixture<OrganicStructureList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganicStructureList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganicStructureList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
