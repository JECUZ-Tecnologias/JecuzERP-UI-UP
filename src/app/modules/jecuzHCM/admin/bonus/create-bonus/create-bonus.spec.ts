import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateBonus } from './create-bonus';

describe('CreateBonus', () => {
  let component: CreateBonus;
  let fixture: ComponentFixture<CreateBonus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateBonus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateBonus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
