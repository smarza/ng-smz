import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmzUiPrimengComponent } from './smz-ui-primeng.component';

describe('SmzUiPrimengComponent', () => {
  let component: SmzUiPrimengComponent;
  let fixture: ComponentFixture<SmzUiPrimengComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmzUiPrimengComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmzUiPrimengComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
