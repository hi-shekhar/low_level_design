export interface TripDispatchRequest {
  readonly tripId: string;
  readonly vehicleId: string;
  readonly distanceKm: number;
  readonly fuelUnitsNeeded: number;
}

export interface FuelPriceProvider {
  getPricePerUnit(vehicleId: string): number;
}

export interface TripLedger {
  record(entry: TripDispatchRecord): void;
  listAll(): readonly TripDispatchRecord[];
}

export interface TripDispatchRecord {
  readonly tripId: string;
  readonly vehicleId: string;
  readonly distanceKm: number;
  readonly fuelUnitsNeeded: number;
  readonly estimatedCost: number;
}
