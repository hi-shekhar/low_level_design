export interface TripMetrics {
  readonly distanceKm: number;
  readonly averageSpeedKmh: number;
  readonly payloadTons: number;
}

export type FuelUnit = "L" | "kWh" | "kg";

export interface FuelConsumptionStrategy {
  readonly fuelType: string;
  readonly unit: FuelUnit;
  // Returns fuel/energy units consumed (milage) for the given trip.
  calculateConsumption(metrics: TripMetrics): number;
  // Returns monetary cost for the consumed units.
  calculateCost(unitsConsumed: number): number;
}

export interface TripCostReport {
  readonly fuelType: string;
  readonly unit: FuelUnit;
  readonly unitsConsumed: number;
  readonly totalCost: number;
}

// Closed for modification when new powertrains are added; open via FuelConsumptionStrategy.
export class TripCostCalculator {
  constructor(private readonly taxRate: number = 0) {
    console.log("taxRate = ", taxRate, taxRate < 0 && taxRate >= 1);
    if (taxRate < 0 || taxRate >= 1) {
      throw new Error("Tax rate must be between 0 and 1");
    }
  }

  calculate(
    metrics: TripMetrics,
    strategy: FuelConsumptionStrategy,
  ): TripCostReport {
    if (isNaN(metrics.distanceKm) || metrics.distanceKm <= 0) {
      throw new Error("Distance must be greater than zero");
    }

    const unitConsumption = strategy.calculateConsumption(metrics);
    const subtotal = strategy.calculateCost(unitConsumption);
    const totalCost = subtotal * (1 + this.taxRate);

    return {
      fuelType: strategy.fuelType,
      unit: strategy.unit,
      unitsConsumed: Number(unitConsumption.toFixed(2)),
      totalCost: Number(totalCost.toFixed(2)),
    };
  }
}
