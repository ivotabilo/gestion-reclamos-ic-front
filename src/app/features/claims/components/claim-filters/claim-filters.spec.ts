import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimFilters } from './claim-filters';

describe('ClaimFilters', () => {
  let component: ClaimFilters;
  let fixture: ComponentFixture<ClaimFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaimFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaimFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
