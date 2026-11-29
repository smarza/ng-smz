import { Injectable } from '@angular/core';
import { SmzDialogRef } from '@ngx-smz/ui-kit';

@Injectable({providedIn: 'root'})
export class DialogCrudStateService {
  public ref: SmzDialogRef;
}