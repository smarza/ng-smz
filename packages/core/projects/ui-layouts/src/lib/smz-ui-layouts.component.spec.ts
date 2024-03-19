import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmzUiLayoutsComponent } from './smz-ui-layouts.component';

describe('SmzUiLayoutsComponent', () => {
  let component: SmzUiLayoutsComponent;
  let fixture: ComponentFixture<SmzUiLayoutsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmzUiLayoutsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmzUiLayoutsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
