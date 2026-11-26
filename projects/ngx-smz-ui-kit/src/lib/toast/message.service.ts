import { EnvironmentProviders, Injectable, InjectionToken, inject, makeEnvironmentProviders, signal } from '@angular/core';

export interface SmzToastAction {
  label: string;
  callback: () => void;
  /** Fecha o toast depois do `callback` (padrao: true). */
  closeOnClick?: boolean;
}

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
  /** Classe de icone (ex.: `fa-solid fa-bell`). Sem ela o toast usa o icone padrao da severidade. */
  icon?: string;
  contentStyleClass?: string;
  styleClass?: string;
  closeIcon?: string;
  /** Barra de progresso do tempo de vida (padrao: true quando nao for `sticky`). */
  showProgress?: boolean;
  /** Mouse ou foco sobre a pilha seguram o fechamento (padrao: true). */
  pauseOnHover?: boolean;
  /** Botao de acao dentro do toast ("Desfazer", "Abrir", "Tentar novamente"). */
  action?: SmzToastAction;
  /** Toast de carregamento: spinner, sem tempo de vida. Use `SmzMessageService.loading()`. */
  loading?: boolean;
  /** `false` impede que esta mensagem seja agrupada com uma identica ja visivel. */
  group?: boolean;
  /** Quantas vezes a mesma mensagem chegou enquanto estava visivel (preenchido pelo servico). */
  count?: number;
  /** Muda a cada atualizacao da mensagem; o container reinicia o tempo de vida (preenchido pelo servico). */
  revision?: number;
  [extra: string]: unknown;
}

/** Controle de um toast ja exibido (ver `SmzMessageService.loading`). */
export interface SmzToastHandle {
  readonly id: unknown;
  /** Atualiza o toast no lugar e reinicia o tempo de vida. */
  update(changes: Partial<SmzToastMessage>): void;
  /** Troca o carregamento pelo resultado de sucesso. Aceita o texto do detalhe ou os campos da mensagem. */
  success(result?: string | Partial<SmzToastMessage>): void;
  /** Troca o carregamento pelo resultado de erro. Aceita o texto do detalhe ou os campos da mensagem. */
  error(result?: string | Partial<SmzToastMessage>): void;
  close(): void;
}

/** Padroes globais dos toasts (ver `provideSmzToastDefaults`). Valem para todo `ui-toast` que nao definir o input. */
export interface SmzToastDefaults {
  showProgress: boolean;
  pauseOnHover: boolean;
  /** Maximo de toasts visiveis por container; os excedentes entram quando abrir espaco. */
  maxVisible: number;
  /** Tempo de vida (ms) quando nem a mensagem nem o container informam. */
  life: number;
  /** Tempo de vida (ms) por severidade (`success`, `info`, `warn`, `error`, `secondary`, `contrast`). */
  lifeBySeverity: Partial<Record<string, number>>;
  /** Mensagem identica a uma ainda visivel reinicia o tempo e mostra um contador em vez de empilhar. */
  groupDuplicates: boolean;
}

export const SMZ_TOAST_DEFAULT_OPTIONS: SmzToastDefaults = {
  showProgress: true,
  pauseOnHover: true,
  maxVisible: 5,
  life: 3000,
  lifeBySeverity: { warn: 6000, error: 6000 },
  groupDuplicates: true,
};

export const SMZ_TOAST_DEFAULTS = new InjectionToken<Partial<SmzToastDefaults>>('SMZ_TOAST_DEFAULTS');

/**
 * Padroes globais do `ui-toast`.
 *
 * providers: [provideSmzToastDefaults({ maxVisible: 3, lifeBySeverity: { error: 10000 } })]
 */
export function provideSmzToastDefaults(defaults: Partial<SmzToastDefaults>): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: SMZ_TOAST_DEFAULTS, useValue: defaults }]);
}

const globalDefaults: Partial<SmzToastDefaults> = {};

/**
 * Padroes globais definidos fora da injecao de dependencias (usado pelo `SmzUiBuilder` do @ngx-smz/core).
 * O token `SMZ_TOAST_DEFAULTS`, quando provido, tem precedencia. Campos `undefined` sao ignorados.
 */
export function smzSetToastDefaults(defaults: Partial<SmzToastDefaults> | null | undefined): void {
  for (const [key, value] of Object.entries(defaults ?? {})) {
    if (value !== undefined && value !== null) (globalDefaults as Record<string, unknown>)[key] = value;
  }
}

/** Padroes em vigor: base do kit, depois `smzSetToastDefaults`, depois o token. */
export function smzResolveToastDefaults(provided?: Partial<SmzToastDefaults> | null): SmzToastDefaults {
  return { ...SMZ_TOAST_DEFAULT_OPTIONS, ...globalDefaults, ...(provided ?? {}) };
}

let nextId = 0;

const GROUP_FIELDS: Array<keyof SmzToastMessage> = ['key', 'severity', 'summary', 'detail', 'icon', 'sticky', 'styleClass'];

function sameContent(a: SmzToastMessage, b: SmzToastMessage): boolean {
  return GROUP_FIELDS.every((field) => (a[field] ?? null) === (b[field] ?? null)) && (a.action?.label ?? null) === (b.action?.label ?? null);
}

/** Barramento de mensagens do toast. Substitui o `MessageService` do PrimeNG. */
@Injectable({ providedIn: 'root' })
export class SmzMessageService {
  private readonly state = signal<ReadonlyArray<SmzToastMessage>>([]);
  private readonly providedDefaults = inject(SMZ_TOAST_DEFAULTS, { optional: true });

  /** Mensagens atualmente na fila (todas as chaves). */
  public readonly messages = this.state.asReadonly();

  public add(message: SmzToastMessage): void {
    this.addAll([message]);
  }

  public addAll(messages: SmzToastMessage[]): void {
    const groupDuplicates = smzResolveToastDefaults(this.providedDefaults).groupDuplicates;
    this.state.update((current) => {
      const next = [...current];
      for (const message of messages) {
        const canGroup = groupDuplicates && message.group !== false && !message.loading && (message.id === undefined || message.id === null);
        const index = canGroup ? next.findIndex((entry) => entry.group !== false && !entry.loading && sameContent(entry, message)) : -1;
        if (index >= 0) {
          const existing = next[index];
          next[index] = { ...existing, count: (existing.count ?? 1) + 1, revision: (existing.revision ?? 0) + 1 };
        }
        else {
          next.push({ ...message, id: message.id ?? `smz-toast-${++nextId}` });
        }
      }
      return next;
    });
  }

  /** Atualiza no lugar a mensagem com esse `id` e reinicia o tempo de vida dela. */
  public update(id: unknown, changes: Partial<SmzToastMessage>): void {
    this.state.update((current) => current.map((entry) => (entry.id === id ? { ...entry, ...changes, id, revision: (entry.revision ?? 0) + 1 } : entry)));
  }

  /**
   * Toast de carregamento que depois vira o resultado, no mesmo lugar.
   *
   * const toast = messages.loading({ summary: 'Gerando Excel...' });
   * exportar().subscribe({ next: () => toast.success('Excel gerado com sucesso.'), error: () => toast.error('Falha ao gerar o Excel.') });
   */
  public loading(message: string | SmzToastMessage): SmzToastHandle {
    const base: SmzToastMessage = typeof message === 'string' ? { summary: message } : message;
    const id = base.id ?? `smz-toast-${++nextId}`;
    this.state.update((current) => [...current, { severity: 'secondary', closable: false, ...base, id, loading: true }]);

    const settle = (severity: string, result?: string | Partial<SmzToastMessage>): void => {
      const changes = typeof result === 'string' ? { detail: result } : (result ?? {});
      this.update(id, { closable: true, ...changes, severity: changes.severity ?? severity, loading: false });
    };

    return {
      id,
      update: (changes) => this.update(id, changes),
      success: (result) => settle('success', result),
      error: (result) => settle('error', result),
      close: () => this.remove({ id }),
    };
  }

  public remove(message: SmzToastMessage): void {
    this.state.update((current) => current.filter((entry) => entry !== message && entry.id !== message.id));
  }

  /** Remove todas as mensagens, ou so as da chave informada. */
  public clear(key?: string): void {
    this.state.update((current) => (key ? current.filter((entry) => entry.key !== key) : []));
  }
}
