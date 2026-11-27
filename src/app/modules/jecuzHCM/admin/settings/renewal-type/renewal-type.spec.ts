import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenewalType } from './renewal-type';

describe('RenewalType', () => {
  let component: RenewalType;
  let fixture: ComponentFixture<RenewalType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RenewalType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenewalType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
