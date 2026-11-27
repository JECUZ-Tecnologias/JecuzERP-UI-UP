import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateStatusType } from './create-status-type';

describe('CreateStatusType', () => {
  let component: CreateStatusType;
  let fixture: ComponentFixture<CreateStatusType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateStatusType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateStatusType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
