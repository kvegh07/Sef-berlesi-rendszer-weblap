import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BerlesekComponent } from './berlesek';

describe('Berlesek', () => {
  let component: BerlesekComponent;
  let fixture: ComponentFixture<BerlesekComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BerlesekComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BerlesekComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
