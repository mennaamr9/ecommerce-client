import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashOrder } from './dash-order';

describe('DashOrder', () => {
  let component: DashOrder;
  let fixture: ComponentFixture<DashOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
