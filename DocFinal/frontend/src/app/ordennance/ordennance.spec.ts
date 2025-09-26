import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ordennance } from './ordennance';

describe('Ordennance', () => {
  let component: Ordennance;
  let fixture: ComponentFixture<Ordennance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ordennance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ordennance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
