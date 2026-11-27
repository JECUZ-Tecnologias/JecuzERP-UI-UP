import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDependentType } from './create-dependent-type';

describe('CreateDependentType', () => {
  let component: CreateDependentType;
  let fixture: ComponentFixture<CreateDependentType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDependentType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateDependentType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
