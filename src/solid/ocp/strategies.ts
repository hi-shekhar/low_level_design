import { FuelConsumptionStrategy, FuelUnit, TripMetrics } from "./tripCost";

export class PetrolStrategy implements FuelConsumptionStrategy {
  readonly fuelType = "PETROL";
  readonly unit: FuelUnit = "L";

  constructor(
    private readonly litersPer100Km: number,
    private readonly pricePerLiter: number,
  ) {
    if (litersPer100Km <= 0 || pricePerLiter <= 0) {
      throw new Error("Petrol rates must be positive");
    }
  }

  calculateConsumption(metrics: TripMetrics): number {
    return (metrics.distanceKm / 100) * this.litersPer100Km;
  }

  calculateCost(unitsConsumed: number): number {
    return unitsConsumed * this.pricePerLiter;
  }
}

export class ElectricStrategy implements FuelConsumptionStrategy {
  readonly fuelType = "ELECTRIC";
  readonly unit: FuelUnit = "kWh";

  constructor(
    private readonly kwhPer100Km: number,
    private readonly pricePerKwh: number,
  ) {
    if (kwhPer100Km <= 0 || pricePerKwh <= 0) {
      throw new Error("Electric rates must be positive");
    }
  }

  calculateConsumption(metrics: TripMetrics): number {
    return (metrics.distanceKm / 100) * this.kwhPer100Km;
  }

  calculateCost(unitsConsumed: number): number {
    return unitsConsumed * this.pricePerKwh;
  }
}

export class HydrogenStrategy implements FuelConsumptionStrategy {
  readonly fuelType = "HYDROGEN";
  readonly unit: FuelUnit = "kg";

  constructor(
    private readonly kgPer100Km: number,
    private readonly pricePerKg: number,
  ) {
    if (kgPer100Km <= 0 || pricePerKg <= 0) {
      throw new Error("Hydrogen rates must be positive");
    }
  }

  calculateConsumption(metrics: TripMetrics): number {
    return (metrics.distanceKm / 100) * this.kgPer100Km;
  }

  calculateCost(unitsConsumed: number): number {
    return unitsConsumed * this.pricePerKg;
  }
}
