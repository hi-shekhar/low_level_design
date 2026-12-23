import { FleetVehicle } from "./contracts";
import { runFleetShift, topUpFuelFleet } from "./operations";
import { DieselTruck } from "./vehicles/dieselTruck";
import { ElectricVan } from "./vehicles/electricVan";

function runLspDemo(): void {
  const truck = new DieselTruck("TRK-1", "Volvo FH", 10_000, 300, 120, 1_200);
  const van = new ElectricVan("VAN-1", "Sprinter EV", 4_500, 65, 320);

  // Both satisfy FleetVehicle: substitutable in shift execution.
  const fleet: readonly FleetVehicle[] = [truck, van];
  runFleetShift(fleet, 150);

  // Only fuel-capable vehicles are passed to fuel top-up (no runtime type-checks).
  const fuelReport = topUpFuelFleet([truck], 250);

  console.log(
    "Post-shift odometers:",
    fleet.map((v) => `${v.id}: ${v.odometerKm} km`),
  );
  console.log("Fuel top-up (L):", Object.fromEntries(fuelReport));
}

runLspDemo();
