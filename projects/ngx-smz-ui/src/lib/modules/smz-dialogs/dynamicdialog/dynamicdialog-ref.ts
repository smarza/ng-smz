import { Observable, Subject } from 'rxjs';

export class DynamicDialogRef {
  public id: string;

  private readonly onCloseSubject = new Subject<unknown>();
  public onClose: Observable<unknown> = this.onCloseSubject.asObservable();

  private readonly onDestroySubject = new Subject<unknown>();
  public onDestroy: Observable<unknown> = this.onDestroySubject.asObservable();

  public close(result?: unknown): void {
    this.onCloseSubject.next(result);
  }

  public destroy(): void {
    this.onDestroySubject.next(null);
  }
}
