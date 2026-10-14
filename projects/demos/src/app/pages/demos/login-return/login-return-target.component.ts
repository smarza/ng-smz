import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthenticationActions } from '@ngx-smz/core';
import { map } from 'rxjs/operators';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-login-return-target',
  standalone: true,
  imports: [SmzButtonComponent],
  templateUrl: './login-return-target.component.html',
  styleUrl: './login-return-target.component.scss',
})
export class LoginReturnTargetComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  public readonly queryParameters = toSignal(
    this.route.queryParamMap.pipe(
      map((queryParamMap) => {
        const entries: { name: string; value: string }[] = [];

        queryParamMap.keys.forEach((name) => {
          const value = queryParamMap.get(name);

          if (value != null) {
            entries.push({ name, value });
          }
        });

        return entries;
      }),
    ),
    { initialValue: [] },
  );

  public logout(): void {
    this.store.dispatch(new AuthenticationActions.Logout(null));
  }
}
