export class DatePlus
{
  static nowDate(): string
  {
    return new Date().toISOString();
  }

  static findDateDifference(previousDate: string): number
  {
    const prev = new Date(previousDate).getTime();
    const now = Date.now();
    return Math.floor((now - prev) / 1000);
  }
}
