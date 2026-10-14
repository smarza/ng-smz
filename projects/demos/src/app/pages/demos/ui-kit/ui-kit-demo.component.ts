import { Component, signal } from '@angular/core';
import { SmzButtonDirective, SmzButtonSeverity, SmzButtonSize, SmzButtonVariant } from '@ngx-smz/ui-kit';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';

@Component({
  selector: 'app-ui-kit-demo',
  imports: [SmzButtonDirective, DemoCodeBlockComponent],
  templateUrl: './ui-kit-demo.component.html',
})
export class UiKitDemoComponent {
  public readonly severities: SmzButtonSeverity[] = ['primary', 'secondary', 'danger', 'success', 'warning'];
  public readonly variants: SmzButtonVariant[] = ['solid', 'outlined', 'text'];
  public readonly sizes: SmzButtonSize[] = ['sm', 'md', 'lg'];

  public readonly darkMode = signal(false);

  public readonly snippet = '<button smzButton severity="danger" variant="outlined" size="sm">Excluir</button>';

  public toggleDarkMode(): void {
    const next = !this.darkMode();
    this.darkMode.set(next);
    if (next) {
      document.documentElement.setAttribute('data-smz-mode', 'dark');
    }
    else {
      document.documentElement.removeAttribute('data-smz-mode');
    }
  }
}
