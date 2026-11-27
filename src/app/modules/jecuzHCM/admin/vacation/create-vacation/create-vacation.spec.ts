import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVacation } from './create-vacation';

describe('CreateVacation', () => {
  let component: CreateVacation;
  let fixture: ComponentFixture<CreateVacation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVacation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVacation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
