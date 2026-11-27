import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusType } from './status-type';

describe('StatusType', () => {
  let component: StatusType;
  let fixture: ComponentFixture<StatusType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatusType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
