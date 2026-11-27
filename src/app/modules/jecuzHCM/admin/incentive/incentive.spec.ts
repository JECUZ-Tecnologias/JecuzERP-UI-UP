import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Incentive } from './incentive';

describe('Incentive', () => {
  let component: Incentive;
  let fixture: ComponentFixture<Incentive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Incentive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Incentive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
