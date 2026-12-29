import { InMemoryTripLedger } from "./adapters/inMemoryTripLedger";
import { StaticFuelPriceProvider } from "./adapters/staticFuelPriceProvider";
import { DispatchService } from "./dispatchService";

function runDipDemo(): void {
  const priceProvider = new StaticFuelPriceProvider({
    "TRK-10": 1.65,
    "VAN-20": 0.34,
  });
  const ledger = new InMemoryTripLedger();
  const service = new DispatchService(priceProvider, ledger);

  const first = service.dispatch({
    tripId: "TRP-101",
    vehicleId: "TRK-10",
    distanceKm: 240,
    fuelUnitsNeeded: 62,
  });

  const second = service.dispatch({
    tripId: "TRP-102",
    vehicleId: "VAN-20",
    distanceKm: 110,
    fuelUnitsNeeded: 26,
  });

  console.log("Dispatched:", [first, second]);
  console.log("Ledger count:", ledger.listAll().length);
}

runDipDemo();
