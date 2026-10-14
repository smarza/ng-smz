import { Injectable, signal } from '@angular/core';

export interface SmzToastMessage {
  /** success | info | warn | error | secondary | contrast (vocabulario antigo) */
  severity?: string;
  summary?: string;
  detail?: string;
  id?: unknown;
  /** Permite ter varios containers `ui-toast`, cada um escutando uma chave. */
  key?: string;
  /** Tempo de vida em ms (padrao do container se omitido). */
  life?: number;
  sticky?: boolean;
  closable?: boolean;
  data?: unknown;
  icon?: string;
  contentStyleClass?: string;
  styleClass?: string;
  closeIcon?: string;
  [extra: string]: unknown;
}

let nextId = 0;

/** Barramento de mensagens do toast. Substitui o `MessageService` do PrimeNG. */
@Injectable({ providedIn: 'root' })
export class SmzMessageService {
  private readonly state = signal<ReadonlyArray<SmzToastMessage>>([]);

  /** Mensagens atualmente na fila (todas as chaves). */
  public readonly messages = this.state.asReadonly();

  public add(message: SmzToastMessage): void {
    this.addAll([message]);
  }

  public addAll(messages: SmzToastMessage[]): void {
    const prepared = messages.map((message) => ({ ...message, id: message.id ?? `smz-toast-${++nextId}` }));
    this.state.update((current) => [...current, ...prepared]);
  }

  public remove(message: SmzToastMessage): void {
    this.state.update((current) => current.filter((entry) => entry !== message && entry.id !== message.id));
  }

  /** Remove todas as mensagens, ou so as da chave informada. */
  public clear(key?: string): void {
    this.state.update((current) => (key ? current.filter((entry) => entry.key !== key) : []));
  }
}
