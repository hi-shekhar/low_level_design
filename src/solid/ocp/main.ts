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

function runOcpDemo(): void {
  const calculator = new TripCostCalculator(0.08);

  const trip: TripMetrics = {
    distanceKm: 350,
    averageSpeedKmh: 95,
    payloadTons: 12,
  };

  const strategies: readonly FuelConsumptionStrategy[] = [
    new PetrolStrategy(9.5, 1.65),
    new ElectricStrategy(22, 0.32),
    new HydrogenStrategy(5.8, 11.5),
  ];

  console.log(
    `Trip: ${trip.distanceKm} km @ ${trip.averageSpeedKmh} km/h (${trip.payloadTons}t payload)`,
  );

  for (const strategy of strategies) {
    const report = calculator.calculate(trip, strategy);
    console.log(
      `[${report.fuelType}] ${report.unitsConsumed} ${report.unit} is $${report.totalCost.toFixed(2)}`,
    );
  }
}

runOcpDemo();
