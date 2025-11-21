import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubareaSelector } from './subarea-selector';

describe('SubareaSelector', () => {
  let component: SubareaSelector;
  let fixture: ComponentFixture<SubareaSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubareaSelector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubareaSelector);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
