import { ComponentRef, Type } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { InjectableContentEntity, InjectableOutput } from './inject-content.model';

export interface ComponentData {
  component: Type<unknown>;
  inputs: InjectableContentEntity[];
  outputs?: InjectableOutput[];
  ref?: { componentRef: ComponentRef<unknown> };
  visibilityDependsOn?: { propertyName: string; formId: string; reversed: boolean; condition?: unknown; conditions?: unknown[] };
  componentId?: string;
}

export interface ComponentDataBase {
  isValid: boolean;
  onValidationError$?: BehaviorSubject<boolean>;
}

export interface SmzInjectableComponent {
  component: Type<unknown>;
  inputs: InjectableContentEntity[];
  outputs?: InjectableOutput[];
  ref?: { componentRef: ComponentRef<unknown> };
  styleClass?: string;
  componentId?: string;
}