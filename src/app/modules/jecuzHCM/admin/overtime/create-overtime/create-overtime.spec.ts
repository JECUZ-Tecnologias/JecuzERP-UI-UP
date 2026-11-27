import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOvertime } from './create-overtime';

describe('CreateOvertime', () => {
  let component: CreateOvertime;
  let fixture: ComponentFixture<CreateOvertime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOvertime]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOvertime);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
