/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { removeElementFromArray } from '../../common/utils/utils';
import { SmzUiBlockConfig } from './smz-ui-block.component';

@Injectable({providedIn: 'root'})
export class SmzUiBlockService {
  public blocks: SmzUiBlockConfig[] = [];
  public blocked = false;
  public onChanges: BehaviorSubject<void> = new BehaviorSubject<void>(null);
  constructor() { }

  public add(key: string, component: any): SmzUiBlockConfig {
    const match = this.blocks.find(x => x.key === key);

    if (match == null) {
      const newBlock: SmzUiBlockConfig = {key, component, blocked: false};
      this.blocks.push(newBlock);
      return newBlock;
    }
    else {
      return match;
    }

  }

  public update(key: string, component: any, blocked: boolean): void {
    const match = this.blocks.find(x => x.key === key);

    if (match != null) {
      match.blocked = blocked;
    }
    else {
      this.add(key, component);
    }
  }

  public remove(key: string): void {
    removeElementFromArray(this.blocks, key, 'key');
  }

  public blockAll(): void {
    this.blocks.forEach(x => x.blocked = true);
    this.blocked = true;
    this.onChanges.next();
  }

  public unBlockAll(): void {
    this.blocks.forEach(x => x.blocked = false);
    this.blocked = false;
    this.onChanges.next();
  }

}