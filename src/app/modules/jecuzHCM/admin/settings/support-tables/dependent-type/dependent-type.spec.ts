import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DependentType } from './dependent-type';

describe('DependentType', () => {
  let component: DependentType;
  let fixture: ComponentFixture<DependentType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DependentType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DependentType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
