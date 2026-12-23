import { FleetVehicle, Rechargeable } from "../contracts";

export class ElectricVan implements FleetVehicle, Rechargeable {
  private _odometerKm: number;
  private _chargePercent: number;

  constructor(
    readonly id: string,
    readonly model: string,
    initialOdometerKm: number,
    initialChargePercent: number,
    readonly maxRangeKm: number,
  ) {
    if (maxRangeKm <= 0) {
      throw new Error("Range must be positive");
    }
    this._odometerKm = initialOdometerKm;
    this._chargePercent = Math.min(Math.max(initialChargePercent, 0), 100);
  }

  get odometerKm(): number {
    return this._odometerKm;
  }

  get chargePercent(): number {
    return this._chargePercent;
  }

  recordTrip(distanceKm: number): void {
    if (distanceKm <= 0) {
      throw new Error("Trip distance must be positive");
    }
    this._odometerKm += distanceKm;
  }

  recharge(percent: number): number {
    if (percent <= 0) {
      throw new Error("Recharge amount must be positive");
    }
    const space = 100 - this._chargePercent;
    const added = Math.min(space, percent);
    this._chargePercent += added;
    return added;
  }
}
