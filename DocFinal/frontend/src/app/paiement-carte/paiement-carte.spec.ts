import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementCarte } from './paiement-carte';

describe('PaiementCarte', () => {
  let component: PaiementCarte;
  let fixture: ComponentFixture<PaiementCarte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaiementCarte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaiementCarte);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
