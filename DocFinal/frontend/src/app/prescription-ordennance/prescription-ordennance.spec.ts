import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescriptionOrdennance } from './prescription-ordennance';

describe('PrescriptionOrdennance', () => {
  let component: PrescriptionOrdennance;
  let fixture: ComponentFixture<PrescriptionOrdennance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrescriptionOrdennance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescriptionOrdennance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
