import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IrtTax } from './irt-tax';

describe('IrtTax', () => {
  let component: IrtTax;
  let fixture: ComponentFixture<IrtTax>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IrtTax]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IrtTax);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
