export class NeutralDatePoint {
  public date: Date;
  public value: number;
  public serieId: string;
  public data: unknown[];

  constructor(
    serieId: string,
    date: Date,
    value: number,
    data: unknown[] | null = null
  ) {
    this.serieId = serieId;
    this.date = date;
    this.value = value;
    this.data = data ?? [];
  }
}
