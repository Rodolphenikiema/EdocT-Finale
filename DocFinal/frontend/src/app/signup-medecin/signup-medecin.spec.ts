import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignupMedecin } from './signup-medecin';

describe('SignupMedecin', () => {
  let component: SignupMedecin;
  let fixture: ComponentFixture<SignupMedecin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignupMedecin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignupMedecin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
