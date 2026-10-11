type DecrementColumnPathDepth = [never, 0, 1, 2, 3, 4];

type IsAnyType<TValue> = 0 extends (1 & TValue) ? true : false;

// A field that is not a known property of the row stays open, so existing columns keep compiling.
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- unresolved column values are intentionally open
type UnresolvedColumnFieldValue = any;

type SpecificColumnPropertyNames<TData> = keyof TData extends infer PropertyName
  ? PropertyName extends string
    ? string extends PropertyName
      ? never
      : PropertyName
    : never
  : never;

type NestedColumnObject<TValue> =
  IsAnyType<TValue> extends true
    ? never
    : NonNullable<TValue> extends readonly unknown[]
      ? never
      : NonNullable<TValue> extends Date
        ? never
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- matches every function shape
        : NonNullable<TValue> extends (...args: any[]) => unknown
          ? never
          : NonNullable<TValue> extends object
            ? NonNullable<TValue>
            : never;

type ColumnPropertyPath<TData, TDepth extends number = 4> =
  IsAnyType<TData> extends true
    ? string
    : TData extends unknown
      ? BuildColumnPropertyPath<NonNullable<TData>, TDepth>
      : never;

export type ColumnFieldName<TData> =
  IsAnyType<TData> extends true
    ? string
    : ColumnPropertyPath<TData> | (string & {});

export type ColumnFieldValue<TData, TField extends string> =
  IsAnyType<TData> extends true
    ? UnresolvedColumnFieldValue
    : string extends TField
      ? UnresolvedColumnFieldValue
      : TData extends unknown
        ? ResolveColumnFieldValue<NonNullable<TData>, TField>
        : never;

type BuildColumnPropertyPath<TData, TDepth extends number> =
  TData extends object
    ? {
      [PropertyName in SpecificColumnPropertyNames<TData>]:
        | PropertyName
        | (NestedColumnObject<TData[PropertyName]> extends never
          ? never
          : TDepth extends 0
            ? never
            : `${PropertyName}.${BuildColumnPropertyPath<NestedColumnObject<TData[PropertyName]>, DecrementColumnPathDepth[TDepth]>}`);
    }[SpecificColumnPropertyNames<TData>]
    : never;

type ResolveColumnFieldValue<TData, TField extends string> =
  IsAnyType<TData> extends true
    ? UnresolvedColumnFieldValue
    : TField extends `${infer PropertyName}.${infer RemainingPath}`
      ? PropertyName extends keyof TData
        ? ResolveColumnFieldValue<NonNullable<TData[PropertyName]>, RemainingPath>
        : UnresolvedColumnFieldValue
      : TField extends keyof TData
        ? TData[TField]
        : UnresolvedColumnFieldValue;
