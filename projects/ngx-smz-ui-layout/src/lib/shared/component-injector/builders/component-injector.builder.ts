import { ComponentType } from '@angular/cdk/overlay';
import { ComponentDataBase, InjectableComponent } from '../interfaces/injectable';

export class BaseComponentInjectorBuilder<TCaller, TItem extends InjectableComponent<ComponentDataBase>> {
  constructor(protected caller: TCaller, protected item: TItem, component: ComponentType<ComponentDataBase> | null) {
    this.item.component = component;
  }

  public addInput<T>(inputKey: string, inputData: T): this {
    this.item.inputs.push({ key: inputKey, data: inputData });
    return this;
  }

  public addOutput<T>(outputKey: string, outputCallback: (data: T) => void): this {
    this.item.outputs.push({ key: outputKey, callback: outputCallback });
    return this;
  }

  public build(): TItem {
    return this.item as TItem;
  }

}

export class ComponentInjectorBuilder<TCaller, TItem extends InjectableComponent<ComponentDataBase>> extends BaseComponentInjectorBuilder<TCaller, TItem> {
  public get back(): TCaller {
    return this.caller;
  }
}