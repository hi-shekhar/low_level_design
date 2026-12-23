import { FleetVehicle, Refuelable } from "./contracts";

// Substitutable batch operations: callers never type-check or catch "not supported" errors.
export function runFleetShift(
  vehicles: readonly FleetVehicle[],
  distanceKm: number,
): void {
  for (const v of vehicles) {
    v.recordTrip(distanceKm);
  }
}

export function topUpFuelFleet(
  vehicles: readonly Refuelable[],
  liters: number,
): Map<string, number> {
  const results = new Map<string, number>();
  for (const v of vehicles) {
    const added = v.refuel(liters);
    results.set((v as unknown as FleetVehicle).id ?? "unknown", added);
  }
  return results;
}
