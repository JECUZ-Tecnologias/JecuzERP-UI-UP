import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaritalStatus } from './marital-status';

describe('MaritalStatus', () => {
  let component: MaritalStatus;
  let fixture: ComponentFixture<MaritalStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaritalStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaritalStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
