import { FuelPriceProvider } from "../contracts";

export class StaticFuelPriceProvider implements FuelPriceProvider {
  private readonly prices: ReadonlyMap<string, number>;

  constructor(pricesByVehicleId: Record<string, number>) {
    this.prices = new Map(Object.entries(pricesByVehicleId));
  }

  getPricePerUnit(vehicleId: string): number {
    const price = this.prices.get(vehicleId);
    if (price === undefined) {
      throw new Error(`No fuel price configured for ${vehicleId}`);
    }
    return price;
  }
}
