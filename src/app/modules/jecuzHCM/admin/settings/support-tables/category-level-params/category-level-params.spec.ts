import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryLevelParams } from './category-level-params';

describe('CategoryLevelParams', () => {
  let component: CategoryLevelParams;
  let fixture: ComponentFixture<CategoryLevelParams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryLevelParams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryLevelParams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
