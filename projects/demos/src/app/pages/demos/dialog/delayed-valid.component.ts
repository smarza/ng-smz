import { ChangeDetectionStrategy, ChangeDetectorRef, Component, NgZone, OnInit, inject } from '@angular/core';

/** Componente injetado em dialog que so vira valido 1,5 s depois de aberto (campo comum, como em muitos consumidores). */
@Component({
  selector: 'app-delayed-valid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<p data-testid="delayed-valid-status">{{ isValid ? "Valido" : "Validando..." }}</p>',
})
export class DelayedValidComponent implements OnInit {
  private readonly zone = inject(NgZone);
  private readonly cdf = inject(ChangeDetectorRef);

  public isValid = false;

  public ngOnInit(): void {
    setTimeout(() => this.zone.run(() => {
      this.isValid = true;
      this.cdf.detectChanges();
    }), 1500);
  }
}
