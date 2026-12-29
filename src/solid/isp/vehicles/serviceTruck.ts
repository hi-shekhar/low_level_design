import { DiagnosticCapable, Drivable, Refuelable } from "../contracts";

export class ServiceTruck implements Drivable, Refuelable, DiagnosticCapable {
  private odometerKm = 0;
  private fuelLiters: number;

  constructor(
    readonly id: string,
    readonly model: string,
    private readonly tankCapacityLiters: number,
    initialFuelLiters: number,
  ) {
    if (tankCapacityLiters <= 0) {
      throw new Error("Tank capacity must be positive");
    }
    this.fuelLiters = Math.min(
      Math.max(initialFuelLiters, 0),
      tankCapacityLiters,
    );
  }

  drive(distanceKm: number): void {
    if (distanceKm <= 0) {
      throw new Error("Distance must be positive");
    }
    this.odometerKm += distanceKm;
  }

  refuel(liters: number): number {
    if (liters <= 0) {
      throw new Error("Refuel amount must be positive");
    }
    const added = Math.min(this.tankCapacityLiters - this.fuelLiters, liters);
    this.fuelLiters += added;
    return added;
  }

  runDiagnostics(): string[] {
    return [
      `${this.id}: diesel exhaust OK`,
      `${this.id}: odometer=${this.odometerKm}km`,
    ];
  }
}
