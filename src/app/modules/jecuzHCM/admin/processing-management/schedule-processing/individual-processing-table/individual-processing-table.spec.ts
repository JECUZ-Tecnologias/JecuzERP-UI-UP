import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualProcessingTable } from './individual-processing-table';

describe('IndividualProcessingTable', () => {
  let component: IndividualProcessingTable;
  let fixture: ComponentFixture<IndividualProcessingTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndividualProcessingTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndividualProcessingTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
