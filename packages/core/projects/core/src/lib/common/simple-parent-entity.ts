import { SimpleEntity } from './simple-entity';

export interface SimpleParentEntity<T>
{
    parentId: T;
    data: SimpleEntity<T>[];
}