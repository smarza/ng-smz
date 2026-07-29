import { SimpleNamedEntity } from '@ngx-smz/core';

export interface PlantDetails {
  name: string;
  topsideModules: SimpleNamedEntity[];
  hullSpaces: SimpleNamedEntity[];
  id: string;
}
