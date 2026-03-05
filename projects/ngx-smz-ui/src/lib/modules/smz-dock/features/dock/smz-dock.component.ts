/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { SmzDockItem, SmzDockService } from '../../services/smz-dock.service';

@Component({
  selector: 'smz-ui-dock',
  templateUrl: './smz-dock.component.html',
  standalone: false
})

export class SmzDockComponent implements OnInit {
  public readonly dockService = inject(SmzDockService);
  private readonly cdr = inject(ChangeDetectorRef);

  public ngOnInit(): void {

  }

  public execute(item: SmzDockItem): void {

    switch (item.type) {
    case 'dialog':
      item.component.restore();
      this.dockService.remove(item.id);
      break;

    default:
      break;
    }
  }
}