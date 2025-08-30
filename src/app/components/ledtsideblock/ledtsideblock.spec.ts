import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ledtsideblock } from './ledtsideblock';

describe('Ledtsideblock', () => {
  let component: Ledtsideblock;
  let fixture: ComponentFixture<Ledtsideblock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ledtsideblock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ledtsideblock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
