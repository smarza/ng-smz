/* eslint-disable @angular-eslint/directive-selector, @angular-eslint/directive-class-suffix -- legacy selector and class name */
import { CommonModule } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Directive, DoCheck, ElementRef, EventEmitter, HostListener, NgModule, Optional, Output } from '@angular/core';
import { NgModel } from '@angular/forms';

@Directive({
  selector: '[smzInputText]',
  host: {
    class: 'p-inputtext p-component p-element',
    '[class.p-filled]': 'filled'
  },
  standalone: false
})
export class SmzInputTextPipe implements DoCheck, AfterViewInit {

  public filled: boolean;
  @Output() public changed: EventEmitter<string> = new EventEmitter<string>();

  constructor(public el: ElementRef, @Optional() public ngModel: NgModel, private cd: ChangeDetectorRef) {}

  public ngAfterViewInit(): void {
    this.updateFilledState();
    this.cd.detectChanges();
  }

  public ngDoCheck(): void {
    this.updateFilledState();
  }

  @HostListener('input', ['$event'])
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- event is used to update the filled state
  public onInput(_event: Event): void {
    this.updateFilledState();
    this.changed.emit(this.ngModel?.model != null ? String(this.ngModel.model) : '');
  }

  public updateFilledState(): void {
    const native = this.el.nativeElement as HTMLInputElement | HTMLTextAreaElement;
    const hasValue = native?.value != null && native.value.length > 0;
    const hasModel = this.ngModel?.model != null;

    this.filled = hasValue || hasModel;
  }

}

@NgModule({
  imports: [CommonModule],
  exports: [SmzInputTextPipe],
  declarations: [SmzInputTextPipe]
})
export class SmzInputTextModule {}