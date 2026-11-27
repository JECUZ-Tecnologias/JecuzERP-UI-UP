import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMaritalStatus } from './create-marital-status';

describe('CreateMaritalStatus', () => {
  let component: CreateMaritalStatus;
  let fixture: ComponentFixture<CreateMaritalStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateMaritalStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateMaritalStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
