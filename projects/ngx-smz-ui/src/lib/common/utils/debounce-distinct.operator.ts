/* eslint-disable @typescript-eslint/no-unsafe-assignment -- timer().subscribe and Message */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- Message.detail */
import { SmzToastMessage as Message } from '@ngx-smz/ui-kit';
import { Observable, Subscription, timer } from 'rxjs';

export function debounceDistinctMessage(delay: number): (source: Observable<Message>) => Observable<Message> {
  return (source: Observable<Message>): Observable<Message> => new Observable(subscriber => {
    let hasValue = false;
    let lastValue: Message | null = null;
    let durationSub: Subscription | null = null;

    const emit = (): void => {
      durationSub?.unsubscribe();
      durationSub = null;
      if (hasValue && lastValue != null) {
        hasValue = false;
        const toEmit = lastValue;
        lastValue = null;
        subscriber.next(toEmit);
      }
    };

    return source.subscribe({
      next(value: Message): void {
        durationSub?.unsubscribe();
        const lastDetail = lastValue?.detail;
        const currentDetail = value?.detail;
        if (hasValue && currentDetail !== lastDetail && lastValue != null) {
          subscriber.next(lastValue);
        }
        hasValue = true;
        lastValue = value;
        durationSub = timer(delay).subscribe((): void => {
          emit();
        });
      },
      error(): void {
      },
      complete(): void {
        emit();
        subscriber.complete();
        lastValue = null;
      }
    });
  });
}