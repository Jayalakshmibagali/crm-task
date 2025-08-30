import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightSideBlock } from './right-side-block';

describe('RightSideBlock', () => {
  let component: RightSideBlock;
  let fixture: ComponentFixture<RightSideBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightSideBlock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RightSideBlock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
