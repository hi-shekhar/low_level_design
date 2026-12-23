import { FleetVehicle } from "./contracts";
import { runFleetShift, topUpFuelFleet } from "./operations";
import { DieselTruck } from "./vehicles/dieselTruck";
import { ElectricVan } from "./vehicles/electricVan";

describe("Liskov Substitution Principle (LSP) — Fleet Vehicles", () => {
  it("substitutes DieselTruck and ElectricVan in runFleetShift without altering invariants", () => {
    const truck = new DieselTruck("TRK-1", "Volvo FH", 1000, 300, 100, 1000);
    const van = new ElectricVan("VAN-1", "EV Van", 2000, 80, 350);
    const fleet: FleetVehicle[] = [truck, van];

    runFleetShift(fleet, 150);

    expect(truck.odometerKm).toBe(1150);
    expect(van.odometerKm).toBe(2150);
  });

  it("clamps refuel and recharge amounts to capacity", () => {
    const truck = new DieselTruck("TRK-2", "MAN TGX", 0, 200, 180, 900);
    const van = new ElectricVan("VAN-2", "e-Transit", 0, 90, 300);

    const report = topUpFuelFleet([truck], 100);
    const addedCharge = van.recharge(50);

    expect(report.get("TRK-2")).toBe(20);
    expect(truck.fuelLevelLiters).toBe(200);
    expect(addedCharge).toBe(10);
    expect(van.chargePercent).toBe(100);
  });

  it("rejects invalid trip distances without mutating odometer", () => {
    const truck = new DieselTruck("TRK-3", "Scania R", 5000, 250, 100, 1100);

    expect(() => runFleetShift([truck], 0)).toThrow(
      "Trip distance must be positive",
    );
    expect(truck.odometerKm).toBe(5000);
  });
});
