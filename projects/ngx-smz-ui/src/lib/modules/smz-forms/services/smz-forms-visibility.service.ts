/* eslint-disable @typescript-eslint/no-explicit-any -- observer/dependsOn value types */
/* eslint-disable @typescript-eslint/no-unsafe-assignment -- event/control values */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- event.value/checked */
/* eslint-disable @typescript-eslint/no-unsafe-call -- .some */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types -- onChangeDropdownEvent */
/* eslint-disable no-console -- dev diagnostic */
import { Injectable } from '@angular/core';
import { SmzCheckBoxControl, SmzControlType, SmzControlTypes } from '../models/control-types';
import { BehaviorSubject } from 'rxjs';
import { SimpleNamedEntity } from '../../../common/models/simple-named-entity';

@Injectable({
  providedIn: 'root'
})
export class SmzFormsVisibilityService {

  public dependsOn: { [ key: string ]: { observers: string[], value: any } };
  public observers: { [ key: string ]: { input: SmzControlTypes; options: BehaviorSubject<any>; formId?: string; sourceKey?: string } };
  /** Inputs that can be observed (registered by the form setup, even while hidden). */
  private sources: { [ key: string ]: SmzControlTypes } = {};
  /** Current value readers (usually backed by the FormControl). */
  private valueResolvers: { [ key: string ]: () => any } = {};
  /** Last value emitted by setValue, used when there is no resolver. */
  private lastValues: { [ key: string ]: any } = {};

  constructor() {
    this.clear();
  }

  public registryObserver(input: SmzControlTypes, formId: string): void {
    // console.log('registryObserver', input);
    const dependsOn = this.getDependsOnKey(input, formId);
    this.observers[formId + input.propertyName] = { input, options: new BehaviorSubject<any[]>([]), formId, sourceKey: dependsOn };

    const data = this.dependsOn[dependsOn];

    if (data == null) {
      this.dependsOn[dependsOn] = { observers: [formId + input.propertyName], value: [] };
    }
    else if (!data.observers.includes(formId + input.propertyName)) {
      data.observers.push(formId + input.propertyName);
    }
  }

  /** Registers an input as a possible visibility source, even if it is never rendered. */
  public registrySource(input: SmzControlTypes, formId: string): void {
    this.sources[formId + input.propertyName] = input;
  }

  /** Registers a function that returns the current raw value of an input (e.g. its FormControl value). */
  public registryValueResolver(input: SmzControlTypes, formId: string, resolver: () => any): void {
    this.valueResolvers[formId + input.propertyName] = resolver;
  }

  /** Normalizes a raw value into the representation compared against the visibility conditions. */
  public normalizeValue(type: SmzControlType, value: any): any {
    switch (type) {
    case SmzControlType.DROPDOWN:
      return value != null && typeof value === 'object' ? value.id : value;
    case SmzControlType.MULTI_SELECT:
      return Array.isArray(value) ? (value as any[]).map((x): any => (x != null && typeof x === 'object' ? x.id : x)) : [];
    default:
      return value;
    }
  }

  /** Evaluates the visibility of an observer for a given (normalized) source value. */
  public evaluateVisibility(sourceType: SmzControlType, value: any, dependsOn: SmzControlTypes['visibilityDependsOn']): boolean {
    let stateCondition = false;
    switch (sourceType) {
    case SmzControlType.CHECKBOX:
      stateCondition = value === true;
      break;

    case SmzControlType.MULTI_SELECT:
      if (dependsOn.conditions != null) {
        stateCondition = dependsOn.conditions.some(c => Array.isArray(value) && value.some(v => v === c));
      }
      else {
        stateCondition = Array.isArray(value) && value.some(x => x === dependsOn.condition);
      }
      break;

    default:
      if (dependsOn.conditions != null) {
        stateCondition = dependsOn.conditions.findIndex(c => c === value) !== -1;
      }
      else {
        stateCondition = value === dependsOn.condition;
      }
      break;
    }

    return dependsOn.reversed ? !stateCondition : stateCondition;
  }

  private getCurrentValue(key: string, source: SmzControlTypes): any {
    const resolver = this.valueResolvers[key];
    if (resolver != null) {
      return this.normalizeValue(source.type, resolver());
    }
    if (key in this.lastValues) {
      return this.lastValues[key];
    }
    return this.normalizeValue(source.type, source.defaultValue);
  }

  /**
   * Re-evaluates the observers of `sourceKey` from the current state of the source
   * (hidden source => hidden observers; visible source => computed from its current value)
   * and cascades through every observer whose visibility changed.
   */
  private refreshObservers(sourceKey: string, visited: Set<string>): void {
    if (visited.has(sourceKey)) {
      return;
    }
    visited.add(sourceKey);

    const source = this.sources[sourceKey];
    const data = this.dependsOn[sourceKey];
    if (source == null || data == null) {
      return;
    }

    const sourceVisible = source.isVisible !== false;
    const value = sourceVisible ? this.getCurrentValue(sourceKey, source) : null;

    for (const observerKey of data.observers) {
      const match = this.observers[observerKey];
      if (match == null) {
        continue;
      }

      const next = sourceVisible ? this.evaluateVisibility(source.type, value, match.input.visibilityDependsOn) : false;
      const previous = match.input.isVisible !== false;
      match.input.isVisible = next;

      if (previous !== next) {
        this.refreshObservers(observerKey, visited);
      }
    }
  }

  /** Must be called whenever the visibility of an input changes outside of the dependency flow. */
  public notifyVisibilityChanged(input: SmzControlTypes, formId: string): void {
    this.refreshObservers(formId + input.propertyName, new Set<string>());
  }

  private getDependsOnKey(input: SmzControlTypes, formId: string): string {
    // console.log('getDependsOnKey input', input);
    return input.visibilityDependsOn.formId != null ? `${input.visibilityDependsOn.formId}${input.visibilityDependsOn.propertyName}` : `${formId}${input.visibilityDependsOn.propertyName}`;
  }

  public registryDependsOnData(input: SmzCheckBoxControl, formId: string): void {
    // console.log('registryDependsOnData input', input);
    const dependsOn = formId + input.propertyName;
    const data = this.dependsOn[dependsOn];

    if (data == null) {
      this.dependsOn[dependsOn] = { observers: [], value: [] };
    }
  }

  public setValue(input: SmzCheckBoxControl, formId: string, onChangeDropdownEvent: any): void {
    // console.log('setValue 2', onChangeDropdownEvent);
    const dependsOn = formId + input.propertyName;
    const data = this.dependsOn[dependsOn];

    let eventValue = null;

    switch (input.type) {
    case SmzControlType.CHECKBOX:
      eventValue = onChangeDropdownEvent.checked;
      break;

    case SmzControlType.DROPDOWN:
      eventValue = onChangeDropdownEvent.value?.id;
      break;

    case SmzControlType.MULTI_SELECT:
      eventValue = (onChangeDropdownEvent.value as SimpleNamedEntity[])?.map(x => x.id);
      break;

    case SmzControlType.RADIO:
      eventValue = onChangeDropdownEvent.value;
      break;
    default:
      break;
    }

    if (data == null) {
      this.dependsOn[dependsOn] = { observers: [], value: eventValue };
    }
    else {
      this.dependsOn[dependsOn].value = eventValue;
    }

    // console.log('this.dependsOn[dependsOn]', this.dependsOn[dependsOn]);
    // console.log('event', onChangeDropdownEvent);

    this.lastValues[dependsOn] = eventValue;
    this.sources[dependsOn] ??= input;

    this.emitToObservers(input, this.dependsOn[dependsOn].observers, eventValue);

    // Cascade: observers whose visibility changed must re-evaluate their own observers.
    const visited = new Set<string>([dependsOn]);
    for (const observer of this.dependsOn[dependsOn].observers) {
      const match = this.observers[observer];
      if (match != null) {
        this.refreshObservers(observer, visited);
      }
    }
  }

  private emitToObservers(input: SmzCheckBoxControl, observers: string[], value: any): void {
    // console.log('-------');
    // console.log('emitToObservers', observers);

    for (const observer of observers) {
      const match = this.observers[observer];

      if (match == null) {
        console.warn('Observer não encontrado.', observer);
      }
      else {
        match.input.isVisible = this.evaluateVisibility(input.type, value, match.input.visibilityDependsOn);
      }
    }
  }

  public clear(): void {
    this.dependsOn = {};
    this.observers = {};
    this.sources = {};
    this.valueResolvers = {};
    this.lastValues = {};
  }

}
