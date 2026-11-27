import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatingUser } from './creating-user';

describe('CreatingUser', () => {
  let component: CreatingUser;
  let fixture: ComponentFixture<CreatingUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatingUser],
    }).compileComponents();

    fixture = TestBed.createComponent(CreatingUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
