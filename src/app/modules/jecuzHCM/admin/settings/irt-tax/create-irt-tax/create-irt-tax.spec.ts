import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateIrtTax } from './create-irt-tax';

describe('CreateIrtTax', () => {
  let component: CreateIrtTax;
  let fixture: ComponentFixture<CreateIrtTax>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateIrtTax]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateIrtTax);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
