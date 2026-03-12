/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, local-rules/no-unknown-member-access, prefer-spread */
import {BehaviorSubject, Observable} from 'rxjs';
import {filter, map} from 'rxjs/operators';
import { replaceNgOnInit } from './replace-ng-oninit';

export interface ResizeObserver {
    observe(target: HTMLElement): void;

    disconnect(): void;
}

type ResizeObserverConstructor = new (callback: (entries: ResizeObserverEntry[]) => void) => ResizeObserver;

interface Proto {
    ngOnInit(): void;

    ngOnDestroy(): void;
}

interface ResizeObserverEntry {
    contentRect: { width: number, height: number };
}

export interface HostElementConfig {
    pipe?: any[];
    selector?: string;
    observable?: boolean;
}

export function HostElement(...args: (string | HostElementConfig)[]): PropertyDecorator {
  const config = (typeof args[args.length - 1] === 'object' ? args.pop() : {}) as HostElementConfig;

  return function factory(proto: Proto, key: string): void {
    let observer: ResizeObserver;

    const properties = (args.length > 0 ? args : [key.replace(/\$$/, '')]) as string[];
    replaceNgOnInit(proto, function() {
      const target = config.selector ?
        this.element.nativeElement.querySelector(config.selector) : this.element.nativeElement;
      const updates = new BehaviorSubject<any>((args.length > 1 ? {} : null));

      setTimeout(() => {
        const ResizeObserverCtor = (window as Window & { ResizeObserver: ResizeObserverConstructor }).ResizeObserver;
        observer = new ResizeObserverCtor((entries: ResizeObserverEntry[]) => updates.next(entries));
        observer.observe(target);
      });

      const pipes = [
        filter(entries => !!entries),
        map((entries: ResizeObserverEntry[]) => entries.length ? entries[0].contentRect : (properties.length > 1 ? {} : null)),
        filter(value => value !== null),
        map(contentRect => // extract values
          properties.reduce((list, arg: string) => {
            list[arg] = contentRect[arg];

            return properties.length > 1 ? list : list[arg];
          }, {})
        ),
        ...(config.pipe || [])
      ];

      const updates$: Observable<any> = updates.pipe.apply(updates, pipes);

      if (config.observable === false) {
        if (properties.length > 1) {
          this[key] = {};
        }

        updates$.subscribe(value => {
          this[key] = value;
        });
      }
      else {
        this[key] = updates$;
      }
    });
  };
}
