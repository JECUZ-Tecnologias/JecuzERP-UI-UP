import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Remuneration } from './remuneration';

describe('Remuneration', () => {
  let component: Remuneration;
  let fixture: ComponentFixture<Remuneration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Remuneration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Remuneration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
