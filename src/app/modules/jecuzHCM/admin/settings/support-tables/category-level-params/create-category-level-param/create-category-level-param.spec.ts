import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCategoryLevelParam } from './create-category-level-param';

describe('CreateCategoryLevelParam', () => {
  let component: CreateCategoryLevelParam;
  let fixture: ComponentFixture<CreateCategoryLevelParam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCategoryLevelParam]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCategoryLevelParam);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
