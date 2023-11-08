import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmzLoginPageComponent } from './smz-login-page.component';

describe('SmzLoginPageComponent', () => {
  let component: SmzLoginPageComponent;
  let fixture: ComponentFixture<SmzLoginPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmzLoginPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmzLoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
