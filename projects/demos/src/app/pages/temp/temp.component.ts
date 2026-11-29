/* eslint-disable no-console */
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TempService } from './temp.service';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-temp',
  imports: [CommonModule, SmzButtonComponent],
  template: `
  <div>
    <h1>Temp Component</h1>
    <button smzButton type="button" label="Dispatch Safe Exception Test" (click)="dispatchSafeExceptionTest()"></button>
    <button smzButton type="button" label="Dispatch Validation Exception Test" (click)="dispatchValidationExceptionTest()"></button>
    <button smzButton type="button" label="Dispatch 500 Error Test" (click)="dispatch500ErrorTest()"></button>
  </div>
  `,
})
export class TempComponent {
  private readonly tempService = inject(TempService);
  public dispatchSafeExceptionTest(): void {
    this.tempService.dispatchSafeExceptionTest()
      .subscribe({
        next: (data) => {
          console.log('data', data);
        },
      });
  }

  public dispatchValidationExceptionTest(): void {
    this.tempService.dispatchValidationExceptionTest()
      .subscribe({
        next: (data) => {
          console.log('data', data);
        },
      });
  }

  public dispatch500ErrorTest(): void {
    this.tempService.dispatch500ErrorTest()
      .subscribe({
        next: (data) => {
          console.log('data', data);
        },
      });
  }
}