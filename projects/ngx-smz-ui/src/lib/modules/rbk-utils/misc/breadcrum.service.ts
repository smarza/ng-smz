import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {

  private itemsSource = new Subject<SmzUiMenuItem[]>();

  public itemsHandler = this.itemsSource.asObservable();

  public setItems(items: SmzUiMenuItem[]): void {
    this.itemsSource.next(items);
  }
}
