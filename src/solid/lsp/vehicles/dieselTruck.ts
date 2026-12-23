import { FleetVehicle, Refuelable } from "../contracts";

export class DieselTruck implements FleetVehicle, Refuelable {
  private _odometerKm: number;
  private _fuelLevelLiters: number;

  constructor(
    readonly id: string,
    readonly model: string,
    initialOdometerKm: number,
    readonly tankCapacityLiters: number,
    initialFuelLiters: number,
    readonly maxRangeKm: number,
  ) {
    if (tankCapacityLiters <= 0 || maxRangeKm <= 0) {
      throw new Error("Capacity and range must be positive");
    }
    this._odometerKm = initialOdometerKm;
    this._fuelLevelLiters = Math.min(
      Math.max(initialFuelLiters, 0),
      tankCapacityLiters,
    );
  }

  get odometerKm(): number {
    return this._odometerKm;
  }

  get fuelLevelLiters(): number {
    return this._fuelLevelLiters;
  }

  recordTrip(distanceKm: number): void {
    if (distanceKm <= 0) {
      throw new Error("Trip distance must be positive");
    }
    this._odometerKm += distanceKm;
  }

  refuel(liters: number): number {
    if (liters <= 0) {
      throw new Error("Refuel amount must be positive");
    }
    const space = this.tankCapacityLiters - this._fuelLevelLiters;
    const added = Math.min(space, liters);
    this._fuelLevelLiters += added;
    return added;
  }
}
