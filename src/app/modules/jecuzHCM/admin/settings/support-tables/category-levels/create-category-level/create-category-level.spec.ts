import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCategoryLevel } from './create-category-level';

describe('CreateCategoryLevel', () => {
  let component: CreateCategoryLevel;
  let fixture: ComponentFixture<CreateCategoryLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCategoryLevel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCategoryLevel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
