import { Vehicle, VehicleRepository } from "../domain/vehicle";

// ============================================================================
// ACTOR: GARAGE / MAINTENANCE TEAM
// Changes ONLY when mechanical inspection or safety rules change.
// ============================================================================
export class MaintenanceService {
  constructor(
    private readonly vehicleRepo: VehicleRepository,
    private readonly serviceIntervalKm: number = 10_000,
  ) {}

  isServiceDue(vehicle: Vehicle): boolean {
    return (
      vehicle.odometerKm - vehicle.lastServiceOdometerKm >=
      this.serviceIntervalKm
    );
  }

  async scheduleMaintenance(vehicleId: string): Promise<Vehicle> {
    const vehicle = await this.vehicleRepo.findById(vehicleId);
    if (!vehicle) {
      throw new Error(`Vehicle ${vehicleId} not found`);
    }
    if (vehicle.status === "IN_TRANSIT") {
      throw new Error(
        "Cannot schedule maintenance while vehicle is in transit",
      );
    }

    vehicle.sendToMaintenance();

    await this.vehicleRepo.save(vehicle);

    return vehicle;
  }
}
