import {
  FuelPriceProvider,
  TripDispatchRecord,
  TripDispatchRequest,
  TripLedger,
} from "./contracts";

export class DispatchService {
  constructor(
    private readonly priceProvider: FuelPriceProvider,
    private readonly ledger: TripLedger,
  ) {}

  dispatch(request: TripDispatchRequest): TripDispatchRecord {
    if (request.distanceKm <= 0 || request.fuelUnitsNeeded <= 0) {
      throw new Error("Trip distance and fuel units must be positive");
    }

    const unitPrice = this.priceProvider.getPricePerUnit(request.vehicleId);
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      throw new Error(`Invalid unit price for vehicle ${request.vehicleId}`);
    }

    const record: TripDispatchRecord = {
      tripId: request.tripId,
      vehicleId: request.vehicleId,
      distanceKm: request.distanceKm,
      fuelUnitsNeeded: request.fuelUnitsNeeded,
      estimatedCost:
        Math.round(request.fuelUnitsNeeded * unitPrice * 100) / 100,
    };

    this.ledger.record(record);
    return record;
  }
}
