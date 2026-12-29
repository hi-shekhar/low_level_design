export interface Identifiable {
  readonly id: string;
  readonly model: string;
}

export interface Drivable extends Identifiable {
  drive(distanceKm: number): void;
}

export interface Refuelable extends Identifiable {
  refuel(liters: number): number;
}

export interface Rechargeable extends Identifiable {
  recharge(percent: number): number;
}

export interface DiagnosticCapable extends Identifiable {
  runDiagnostics(): string[];
}
