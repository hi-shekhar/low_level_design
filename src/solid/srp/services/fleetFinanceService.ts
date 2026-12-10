import { Vehicle } from "../domain/vehicle";

// ============================================================================
// ACTOR: ACCOUNTING / FINANCE TEAM
// Changes ONLY when tax, depreciation, or fuel cost policies change.
// ============================================================================
export class FleetFinanceService {
  /**
   * Straight-line depreciation calculation.
   * Pure function: zero side effects, trivial to unit test.
   */
  calculateDepreciatedValue(
    vehicle: Vehicle,
    yearsInService: number,
    usefulLifeYears: number = 5,
    salvageRate: number = 0.1,
  ): number {
    if (usefulLifeYears <= 0 || salvageRate < 0 || salvageRate >= 1) {
      return 0;
    }

    if (yearsInService <= 0) return vehicle.purchasePrice;

    const salvageValue = vehicle.purchasePrice * salvageRate;
    if (yearsInService >= usefulLifeYears) return salvageValue;

    const annualDepreciation =
      (vehicle.purchasePrice - salvageValue) / usefulLifeYears;
    return Number(
      (vehicle.purchasePrice - annualDepreciation * yearsInService).toFixed(2),
    );
  }

  calculateFuelCostPerKm(totalFuelCost: number, distanceKm: number): number {
    if (distanceKm <= 0) throw new Error("Distance must be greater than zero");
    return Number((totalFuelCost / distanceKm).toFixed(2));
  }
}
