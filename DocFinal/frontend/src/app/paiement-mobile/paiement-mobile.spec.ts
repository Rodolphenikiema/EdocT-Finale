import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementMobile } from './paiement-mobile';

describe('PaiementMobile', () => {
  let component: PaiementMobile;
  let fixture: ComponentFixture<PaiementMobile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaiementMobile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaiementMobile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
