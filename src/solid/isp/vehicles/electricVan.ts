import { DiagnosticCapable, Drivable, Rechargeable } from "../contracts";

export class ElectricVan implements Drivable, Rechargeable, DiagnosticCapable {
  private odometerKm = 0;
  private chargePercent: number;

  constructor(
    readonly id: string,
    readonly model: string,
    initialChargePercent: number,
  ) {
    this.chargePercent = Math.min(Math.max(initialChargePercent, 0), 100);
  }

  drive(distanceKm: number): void {
    if (distanceKm <= 0) {
      throw new Error("Distance must be positive");
    }
    this.odometerKm += distanceKm;
  }

  recharge(percent: number): number {
    if (percent <= 0) {
      throw new Error("Recharge amount must be positive");
    }
    const added = Math.min(100 - this.chargePercent, percent);
    this.chargePercent += added;
    return added;
  }

  runDiagnostics(): string[] {
    return [
      `${this.id}: BMS nominal`,
      `${this.id}: charge=${this.chargePercent}%`,
    ];
  }
}
