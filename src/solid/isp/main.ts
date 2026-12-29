import { ServiceTruck } from "./vehicles/serviceTruck";
import { ElectricVan } from "./vehicles/electricVan";
import {
  chargeAtDock,
  dispatchRoutes,
  inspectFleet,
  refuelAtPump,
} from "./operations";

function runIspDemo(): void {
  const truck = new ServiceTruck("TRK-10", "Freightliner M2", 250, 180);
  const van = new ElectricVan("VAN-20", "Rivian EDV", 55);

  dispatchRoutes([truck, van], 75);
  const fuelReport = refuelAtPump([truck], 100);
  const chargeReport = chargeAtDock([van], 30);
  const checks = inspectFleet([truck, van]);

  console.log("Refueled:", Object.fromEntries(fuelReport));
  console.log("Charged:", Object.fromEntries(chargeReport));
  console.log("Diagnostics:", checks);
}

runIspDemo();
