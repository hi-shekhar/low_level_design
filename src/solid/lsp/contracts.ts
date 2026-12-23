export interface FleetVehicle {
  readonly id: string;
  readonly model: string;
  readonly odometerKm: number;
  readonly maxRangeKm: number;
  recordTrip(distanceKm: number): void;
}

export interface Refuelable {
  readonly fuelLevelLiters: number;
  readonly tankCapacityLiters: number;
  refuel(liters: number): number; // returns actual liters added
}

export interface Rechargeable {
  readonly chargePercent: number; // 0..100
  recharge(percent: number): number; // returns actual % added
}
