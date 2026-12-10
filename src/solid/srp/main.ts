import { Driver } from "./domain/driver";
import { Vehicle } from "./domain/vehicle";
import { InMemoryDriverRepository } from "./repositories/driverRepository";
import { InMemoryVehicleRepository } from "./repositories/vehicleRepository";
import { DispatchService } from "./services/dispatchService";
import { FleetFinanceService } from "./services/fleetFinanceService";
import { MaintenanceService } from "./services/maintenanceService";

async function runFleetLifecycleDemo(): Promise<void> {
  // ==========================================================================
  // 1. INFRASTRUCTURE / DB TEAM
  // Setup persistence stores and seed initial domain entities.
  // ==========================================================================
  const vehicleRepo = new InMemoryVehicleRepository();
  const driverRepo = new InMemoryDriverRepository();

  const truck = new Vehicle({
    id: "VEH-001",
    licensePlate: "KR-9482X",
    model: "Volvo FH16",
    purchasePrice: 120000,
    odometerKm: 49500,
    lastServiceOdometerKm: 40000,
    status: "AVAILABLE",
  });

  const driver = new Driver({
    id: "DRV-101",
    name: "Alex Kowalski",
    licenseClass: "HEAVY",
    isAvailable: true,
  });

  await vehicleRepo.save(truck);
  await driverRepo.save(driver);

  // ==========================================================================
  // 2. ACTOR: FLEET OPERATIONS / DISPATCH
  // Assigns an available driver to an available vehicle.
  // ==========================================================================
  const dispatchService = new DispatchService(vehicleRepo, driverRepo);

  const assignment = await dispatchService.assignDriver(truck.id, driver.id);
  console.log("1. Dispatched:", assignment);
  console.log(
    `   Vehicle status: ${truck.status} | Driver available: ${driver.availability}`,
  );

  // Complete the 800 km trip (49,500 km to 50,300 km) and release the driver
  truck.recordTrip(800);
  driver.releaseFromTrip();
  await Promise.all([vehicleRepo.save(truck), driverRepo.save(driver)]);
  console.log(
    `   Trip completed. Odometer: ${truck.odometerKm} km | Status: ${truck.status}`,
  );

  // ==========================================================================
  // 3. ACTOR: GARAGE / MAINTENANCE TEAM
  // Checks if service interval (10,000 km) is exceeded and logs maintenance.
  // ==========================================================================
  const maintenanceService = new MaintenanceService(vehicleRepo, 10000);

  // 50,300 km - 40,000 km = 10,300 km driven since last service to due!
  if (maintenanceService.isServiceDue(truck)) {
    const inShop = await maintenanceService.scheduleMaintenance(truck.id);
    console.log(`2. Maintenance scheduled. Status: ${inShop.status}`);

    // Mechanic completes the service and resets the service odometer baseline
    inShop.recordService(inShop.odometerKm);
    await vehicleRepo.save(inShop);
    console.log(
      `   Service completed. Status: ${inShop.status} | Last service at: ${inShop.lastServiceOdometerKm} km`,
    );
  }

  // ==========================================================================
  // 4. ACTOR: ACCOUNTING / FINANCE TEAM
  // Evaluates asset depreciation and fuel efficiency without touching DB or dispatch.
  // ==========================================================================
  const financeService = new FleetFinanceService();

  const currentAssetValue = financeService.calculateDepreciatedValue(truck, 2);
  const fuelCostPerKm = financeService.calculateFuelCostPerKm(420, 800);

  console.log("3. Finance Report:");
  console.log(`   Depreciated value after 2 years: $${currentAssetValue}`);
  console.log(`   Trip fuel efficiency: $${fuelCostPerKm}/km`);
}

runFleetLifecycleDemo().catch(console.error);
