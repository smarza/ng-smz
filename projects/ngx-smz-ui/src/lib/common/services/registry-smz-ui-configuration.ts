import { SmzUiBuilder } from '../../builders/smz-ui/ui-builder';
import { GlobalInjector } from './global-injector';

export function RegistrySmzUiConfiguration(builder: SmzUiBuilder): boolean {
  GlobalInjector.config = builder.build();
  return true;
}