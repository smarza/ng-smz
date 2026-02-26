export class NeutralCategoryPoint {
  public category: string;
  public value: number;
  public serieId: string;
  public data: unknown[];

  constructor(category: string, value: number, data: unknown[]);
  constructor(serieId: string, category: string, value: number, data: unknown[]);
  constructor(...constructorArguments: unknown[]) {
    if (constructorArguments.length === 3) {
      this.category = constructorArguments[0];
      this.value = constructorArguments[1];
      this.data = constructorArguments[2] ?? [];
    }
    else {
      this.serieId = constructorArguments[0];
      this.category = constructorArguments[1];
      this.value = constructorArguments[2];
      this.data = constructorArguments[3] ?? [];
    }
  }
}
