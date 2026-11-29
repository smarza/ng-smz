import { Observable, Subject } from 'rxjs';

/** Configuracao de um dialog aberto por `SmzDialogService`. Tambem e o token de DI para o componente do conteudo. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- dados livres do consumidor
export class SmzDialogConfig<TData = any> {
  public data?: TData;
  public header?: string;
  public width?: string;
  public height?: string;
  public showHeader?: boolean;
  public modal?: boolean;
  public closable?: boolean;
  public closeOnEscape?: boolean;
  public dismissableMask?: boolean;
  public baseZIndex?: number;
  public style?: Record<string, string>;
  public contentStyle?: Record<string, string>;
  public styleClass?: string;
}

/** Referencia ao dialog aberto. Injetavel no componente do conteudo para fechar com um resultado. */
export class SmzDialogRef<TResult = unknown> {
  private readonly closeSubject = new Subject<TResult | undefined>();
  private closeHandler: () => void = () => undefined;

  /** Emite o resultado quando o dialog fecha. */
  public readonly onClose: Observable<TResult | undefined> = this.closeSubject.asObservable();

  public close(result?: TResult): void {
    this.closeSubject.next(result);
    this.closeSubject.complete();
    this.closeHandler();
  }

  /** @internal registrado pelo servico para destruir o overlay. */
  public bind(closeHandler: () => void): void {
    this.closeHandler = closeHandler;
  }
}
