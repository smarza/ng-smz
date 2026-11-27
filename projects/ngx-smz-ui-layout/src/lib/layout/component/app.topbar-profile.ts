import { ChangeDetectionStrategy, Component, Signal, computed, input, isSignal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Observable, isObservable, of, switchMap } from 'rxjs';

/**
 * Valor que a topbar aceita em três formas: fixo, `Signal` ou `Observable`. O app entrega o que já tem
 * (um seletor do seu estado de autenticação, um `computed`, um texto fixo) e a casca não conhece o formato desse estado.
 */
export type TopbarValue<T> = T | Signal<T> | Observable<T>;

/** Lê um {@link TopbarValue} como signal. Precisa de contexto de injeção (campo de classe ou construtor). */
function topbarValueSignal(source: Signal<TopbarValue<string> | undefined>): Signal<string> {
  const emitted = toSignal(
    toObservable(source).pipe(switchMap((value) => (isObservable(value) ? value : of(null)))),
    { initialValue: null },
  );

  return computed(() => {
    const value = source();
    if (isObservable(value)) {
      return emitted() ?? '';
    }

    return (isSignal(value) ? value() : value) ?? '';
  });
}

/**
 * Texto do perfil na topbar: a mensagem seguida do nome do usuário (`Olá, Maria`), como nos layouts antigos
 * (`profileMessage` + `usernameProperty`). Fica ao lado do avatar ou do ícone e abre o mesmo menu.
 */
@Component({
  selector: 'app-topbar-profile-text',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: '<span data-smz-part="profile-message">{{ messageText() }}</span><span data-smz-part="profile-username">{{ usernameText() }}</span>',
})
export class AppTopbarProfileText {
  public readonly message = input<TopbarValue<string> | undefined>(undefined);
  public readonly username = input<TopbarValue<string> | undefined>(undefined);

  protected readonly messageText = topbarValueSignal(this.message);
  protected readonly usernameText = topbarValueSignal(this.username);
}
