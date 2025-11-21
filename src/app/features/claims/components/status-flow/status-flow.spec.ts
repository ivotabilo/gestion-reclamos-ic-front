import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusFlow } from './status-flow';

describe('StatusFlow', () => {
  let component: StatusFlow;
  let fixture: ComponentFixture<StatusFlow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusFlow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatusFlow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
