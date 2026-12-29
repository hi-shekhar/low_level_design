import { InMemoryTripLedger } from "./adapters/inMemoryTripLedger";
import { StaticFuelPriceProvider } from "./adapters/staticFuelPriceProvider";
import { FuelPriceProvider, TripLedger } from "./contracts";
import { DispatchService } from "./dispatchService";

describe("Dependency Inversion Principle (DIP) — DispatchService", () => {
  it("dispatches using injected abstractions and persists to the ledger", () => {
    const prices = new StaticFuelPriceProvider({ "TRK-1": 2.0 });
    const ledger = new InMemoryTripLedger();
    const service = new DispatchService(prices, ledger);

    const record = service.dispatch({
      tripId: "TRP-1",
      vehicleId: "TRK-1",
      distanceKm: 100,
      fuelUnitsNeeded: 25,
    });

    expect(record.estimatedCost).toBe(50);
    expect(ledger.listAll()).toHaveLength(1);
  });

  it("isolates high-level policy from low-level failures via test doubles", () => {
    const failingPrices: FuelPriceProvider = {
      getPricePerUnit: () => 1.5,
    };
    const recorded: string[] = [];
    const spyLedger: TripLedger = {
      record: (entry) => {
        recorded.push(entry.tripId);
      },
      listAll: () => [],
    };

    const service = new DispatchService(failingPrices, spyLedger);
    service.dispatch({
      tripId: "TRP-9",
      vehicleId: "TRK-9",
      distanceKm: 50,
      fuelUnitsNeeded: 10,
    });

    expect(recorded).toEqual(["TRP-9"]);
  });

  it("rejects invalid trip metrics before touching the ledger", () => {
    const prices = new StaticFuelPriceProvider({ "TRK-1": 2.0 });
    const ledger = new InMemoryTripLedger();
    const service = new DispatchService(prices, ledger);

    expect(() =>
      service.dispatch({
        tripId: "TRP-BAD",
        vehicleId: "TRK-1",
        distanceKm: 0,
        fuelUnitsNeeded: 10,
      }),
    ).toThrow("Trip distance and fuel units must be positive");

    expect(ledger.listAll()).toHaveLength(0);
  });
});
