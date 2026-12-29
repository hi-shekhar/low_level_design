import {
  chargeAtDock,
  dispatchRoutes,
  inspectFleet,
  refuelAtPump,
} from "./operations";
import { ElectricVan } from "./vehicles/electricVan";
import { ServiceTruck } from "./vehicles/serviceTruck";

describe("Interface Segregation Principle (ISP) — Fleet Clients", () => {
  it("routes mixed vehicles through Drivable without fuel/charge coupling", () => {
    const truck = new ServiceTruck("TRK-1", "M2", 200, 100);
    const van = new ElectricVan("VAN-1", "EDV", 60);

    expect(() => dispatchRoutes([truck, van], 50)).not.toThrow();
  });

  it("isolates refueling and charging clients to capable vehicles", () => {
    const truck = new ServiceTruck("TRK-2", "M2", 200, 150);
    const van = new ElectricVan("VAN-2", "EDV", 80);

    const fuel = refuelAtPump([truck], 100);
    const charge = chargeAtDock([van], 40);

    expect(fuel.get("TRK-2")).toBe(50);
    expect(charge.get("VAN-2")).toBe(20);
  });

  it("collects diagnostics across heterogeneous fleet units", () => {
    const truck = new ServiceTruck("TRK-3", "M2", 200, 200);
    const van = new ElectricVan("VAN-3", "EDV", 50);

    const findings = inspectFleet([truck, van]);

    expect(findings).toHaveLength(4);
    expect(findings.some((line) => line.includes("diesel exhaust OK"))).toBe(
      true,
    );
    expect(findings.some((line) => line.includes("BMS nominal"))).toBe(true);
  });
});
