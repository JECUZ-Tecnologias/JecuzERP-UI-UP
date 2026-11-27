import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOvertimeType } from './create-overtime-type';

describe('CreateOvertimeType', () => {
  let component: CreateOvertimeType;
  let fixture: ComponentFixture<CreateOvertimeType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOvertimeType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOvertimeType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
