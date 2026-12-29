import {
  DiagnosticCapable,
  Drivable,
  Rechargeable,
  Refuelable,
} from "./contracts";

export function dispatchRoutes(
  vehicles: readonly Drivable[],
  distanceKm: number,
): void {
  for (const vehicle of vehicles) {
    vehicle.drive(distanceKm);
  }
}

export function refuelAtPump(
  stations: readonly Refuelable[],
  liters: number,
): Map<string, number> {
  const report = new Map<string, number>();
  for (const vehicle of stations) {
    report.set(vehicle.id, vehicle.refuel(liters));
  }
  return report;
}

export function chargeAtDock(
  docks: readonly Rechargeable[],
  percent: number,
): Map<string, number> {
  const report = new Map<string, number>();
  for (const vehicle of docks) {
    report.set(vehicle.id, vehicle.recharge(percent));
  }
  return report;
}

export function inspectFleet(units: readonly DiagnosticCapable[]): string[] {
  return units.flatMap((unit) => unit.runDiagnostics());
}
