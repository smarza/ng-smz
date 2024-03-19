import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmzUiMatComponent } from './smz-ui-mat.component';

describe('SmzUiMatComponent', () => {
  let component: SmzUiMatComponent;
  let fixture: ComponentFixture<SmzUiMatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmzUiMatComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmzUiMatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
