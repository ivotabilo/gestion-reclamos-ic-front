import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalComments } from './internal-comments';

describe('InternalComments', () => {
  let component: InternalComments;
  let fixture: ComponentFixture<InternalComments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternalComments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternalComments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
