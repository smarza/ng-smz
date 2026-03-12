import { Component, OnInit, ViewEncapsulation, Input } from '@angular/core';

@Component({
  selector: 'smz-message-content',
  templateUrl: './message-content.component.html',
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class MessageContentComponent implements OnInit {
  @Input() public data: string;
  public isValid = true;

  public ngOnInit(): void {
    // component init
  }
}
