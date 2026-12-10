import { Driver } from "./domain/driver";
import { Vehicle } from "./domain/vehicle";
import { InMemoryDriverRepository } from "./repositories/driverRepository";
import { InMemoryVehicleRepository } from "./repositories/vehicleRepository";
import { DispatchService } from "./services/dispatchService";
import { FleetFinanceService } from "./services/fleetFinanceService";
import { MaintenanceService } from "./services/maintenanceService";

describe("SRP Benchmark: Fleet Management System", () => {
  const createSampleVehicle = (overrides = {}) =>
    new Vehicle({
      id: "VEH-001",
      licensePlate: "KR-9482X",
      model: "Volvo FH16",
      purchasePrice: 120_000,
      odometerKm: 49_500,
      lastServiceOdometerKm: 40_000,
      status: "AVAILABLE",
      ...overrides,
    });

  const createSampleDriver = (overrides = {}) =>
    new Driver({
      id: "DRV-101",
      name: "Alex Kowalski",
      licenseClass: "HEAVY",
      isAvailable: true,
      ...overrides,
    });

  // ==========================================================================
  // 1. DOMAIN ENTITY INVARIANTS (Vehicle)
  // ==========================================================================
  describe("Vehicle Domain Entity", () => {
    it("should reject negative odometer or odometer lower than last service", () => {
      expect(() => createSampleVehicle({ odometerKm: -10 })).toThrow();
      expect(() =>
        createSampleVehicle({
          odometerKm: 35_000,
          lastServiceOdometerKm: 40_000,
        }),
      ).toThrow();
    });

    it("should transition AVAILABLE to IN_TRANSIT to AVAILABLE via recordTrip", () => {
      const truck = createSampleVehicle();

      truck.markInTransit();
      expect(truck.status).toBe("IN_TRANSIT");

      truck.recordTrip(800);
      expect(truck.odometerKm).toBe(50_300);
      expect(truck.lastServiceOdometerKm).toBe(40_000); // unchanged until serviced
      expect(truck.status).toBe("AVAILABLE");
    });

    it("should prevent sending an IN_TRANSIT vehicle directly to maintenance", () => {
      const truck = createSampleVehicle({ status: "IN_TRANSIT" });

      expect(() => truck.sendToMaintenance()).toThrow(/IN_TRANSIT/);
    });

    it("should reset service baseline and make vehicle AVAILABLE upon recordService", () => {
      const truck = createSampleVehicle({
        odometerKm: 50_300,
        status: "IN_MAINTENANCE",
      });

      truck.recordService(50_300);
      expect(truck.lastServiceOdometerKm).toBe(50_300);
      expect(truck.status).toBe("AVAILABLE");
    });
  });

  // ==========================================================================
  // 2. ACTOR: FLEET OPERATIONS (DispatchService)
  // ==========================================================================
  describe("DispatchService", () => {
    it("should assign an available driver to an available vehicle and persist both", async () => {
      const vehicleRepo = new InMemoryVehicleRepository();
      const driverRepo = new InMemoryDriverRepository();
      const dispatchService = new DispatchService(vehicleRepo, driverRepo);

      const truck = createSampleVehicle();
      const driver = createSampleDriver();
      await vehicleRepo.save(truck);
      await driverRepo.save(driver);

      const result = await dispatchService.assignDriver(truck.id, driver.id);

      expect(result.vehicleId).toBe(truck.id);
      expect(result.driverId).toBe(driver.id);
      expect((await vehicleRepo.findById(truck.id))?.status).toBe("IN_TRANSIT");
      expect((await driverRepo.findById(driver.id))?.availability).toBe(false);
    });

    it("should throw if driver is already unavailable", async () => {
      const vehicleRepo = new InMemoryVehicleRepository();
      const driverRepo = new InMemoryDriverRepository();
      const dispatchService = new DispatchService(vehicleRepo, driverRepo);

      await vehicleRepo.save(createSampleVehicle());
      await driverRepo.save(createSampleDriver({ isAvailable: false }));

      await expect(
        dispatchService.assignDriver("VEH-001", "DRV-101"),
      ).rejects.toThrow(/unavailable/i);
    });
  });

  // ==========================================================================
  // 3. ACTOR: GARAGE / MAINTENANCE (MaintenanceService)
  // ==========================================================================
  describe("MaintenanceService", () => {
    it("should detect when service interval is reached and schedule maintenance", async () => {
      const vehicleRepo = new InMemoryVehicleRepository();
      const maintenanceService = new MaintenanceService(vehicleRepo, 10_000);

      const truck = createSampleVehicle({
        odometerKm: 50_300,
        lastServiceOdometerKm: 40_000,
      });
      await vehicleRepo.save(truck);

      expect(maintenanceService.isServiceDue(truck)).toBe(true);

      const updated = await maintenanceService.scheduleMaintenance(truck.id);
      expect(updated.status).toBe("IN_MAINTENANCE");
    });
  });

  // ==========================================================================
  // 4. ACTOR: ACCOUNTING / FINANCE (FleetFinanceService)
  // ==========================================================================
  describe("FleetFinanceService", () => {
    const financeService = new FleetFinanceService();

    it("should calculate straight-line depreciation accurately", () => {
      const truck = createSampleVehicle({ purchasePrice: 100_000 });
      // 5 years useful life, 10% salvage ($10k) to $18k depreciation/year
      expect(financeService.calculateDepreciatedValue(truck, 2)).toBe(64_000);
      expect(financeService.calculateDepreciatedValue(truck, 6)).toBe(10_000);
    });

    it("should calculate fuel cost per km and guard against zero distance", () => {
      expect(financeService.calculateFuelCostPerKm(420, 800)).toBe(0.53);
      expect(() => financeService.calculateFuelCostPerKm(420, 0)).toThrow();
    });
  });
});
