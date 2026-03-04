export interface InjectableContentEntity {
  input: string;
  data: unknown;
}

export interface InjectableOutput {
  output: string;
  callback?: (data: unknown) => void;
}
