import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateRenewalType } from './create-renewal-type';

describe('CreateRenewalType', () => {
  let component: CreateRenewalType;
  let fixture: ComponentFixture<CreateRenewalType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateRenewalType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateRenewalType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
