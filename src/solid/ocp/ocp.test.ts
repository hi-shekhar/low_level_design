import {
  ElectricStrategy,
  HydrogenStrategy,
  PetrolStrategy,
} from "./strategies";
import {
  FuelConsumptionStrategy,
  TripCostCalculator,
  TripMetrics,
} from "./tripCost";

describe("Open/Closed Principle (OCP) — Fleet Fuel Costing", () => {
  const baseTrip: TripMetrics = {
    distanceKm: 200,
    averageSpeedKmh: 80,
    payloadTons: 1,
  };

  it("calculates petrol trip consumption and taxed cost", () => {
    const calculator = new TripCostCalculator(0.1);
    const petrol = new PetrolStrategy(10, 1.5);

    expect(calculator.calculate(baseTrip, petrol)).toEqual({
      fuelType: "PETROL",
      unit: "L",
      unitsConsumed: 20,
      totalCost: 33,
    });
  });

  it("applies highway penalty for electric strategy above 90 km/h", () => {
    const calculator = new TripCostCalculator(0);
    const electric = new ElectricStrategy(20, 0.3);

    expect(
      calculator.calculate({ ...baseTrip, averageSpeedKmh: 110 }, electric),
    ).toEqual({
      fuelType: "ELECTRIC",
      unit: "kWh",
      unitsConsumed: 40,
      totalCost: 12,
    });
  });

  it("extends functionality with HydrogenStrategy without modifying TripCostCalculator", () => {
    const calculator = new TripCostCalculator(0.05);
    const hydrogen = new HydrogenStrategy(6, 12);

    expect(
      calculator.calculate({ ...baseTrip, payloadTons: 12 }, hydrogen),
    ).toEqual({
      fuelType: "HYDROGEN",
      unit: "kg",
      unitsConsumed: 12,
      totalCost: 151.2,
    });
  });

  it("accepts a custom inline strategy conforming to FuelConsumptionStrategy", () => {
    const calculator = new TripCostCalculator(0);
    const lpg: FuelConsumptionStrategy = {
      fuelType: "LPG",
      unit: "L",
      calculateConsumption: (m) => m.distanceKm * 0.12,
      calculateCost: (units) => units * 0.9,
    };

    expect(calculator.calculate(baseTrip, lpg)).toEqual({
      fuelType: "LPG",
      unit: "L",
      unitsConsumed: 24,
      totalCost: 21.6,
    });
  });

  it("rejects invalid configuration and trip metrics", () => {
    expect(() => new TripCostCalculator(-0.1)).toThrow(
      "Tax rate must be between 0 and 1",
    );
    expect(() => new HydrogenStrategy(0, 12)).toThrow(
      "Hydrogen rates must be positive",
    );

    const calculator = new TripCostCalculator(0);
    const petrol = new PetrolStrategy(10, 1.5);

    expect(() =>
      calculator.calculate({ ...baseTrip, distanceKm: 0 }, petrol),
    ).toThrow("Distance must be greater than zero");

    expect(() =>
      calculator.calculate({ ...baseTrip, distanceKm: Number.NaN }, petrol),
    ).toThrow("Distance must be greater than zero");
  });
});
