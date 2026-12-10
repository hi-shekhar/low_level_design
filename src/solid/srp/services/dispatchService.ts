import { DriverRepository } from "../domain/driver";
import { VehicleRepository } from "../domain/vehicle";

export interface AssignmentResult {
  readonly vehicleId: string;
  readonly driverId: string;
  readonly assignedAt: Date;
}

// ============================================================================
// ACTOR: FLEET OPERATIONS / DISPATCH
// Changes ONLY when driver assignment or shift eligibility rules change.
// ============================================================================
export class DispatchService {
  constructor(
    private readonly vehicleRepo: VehicleRepository,
    private readonly driverRepo: DriverRepository,
  ) {}

  async assignDriver(
    vehicleId: string,
    driverId: string,
  ): Promise<AssignmentResult> {
    const driver = await this.driverRepo.findById(driverId);

    if (!driver) {
      throw new Error(`Driver ${driverId} is not found`);
    }

    if (!driver.availability) {
      throw new Error(`Driver ${driverId} is unavailable`);
    }

    const vehicle = await this.vehicleRepo.findById(vehicleId);
    if (!vehicle) throw new Error(`Vehicle ${vehicleId} not found`);
    if (vehicle.status !== "AVAILABLE") {
      throw new Error(
        `Vehicle ${vehicle.licensePlate} is ${vehicle.status}, cannot dispatch`,
      );
    }

    vehicle.markInTransit();
    driver.assignToTrip();

    await Promise.all([
      this.vehicleRepo.save(vehicle),
      this.driverRepo.save(driver),
    ]);

    return {
      vehicleId: vehicle.id,
      driverId: driver.id,
      assignedAt: new Date(),
    };
  }
}
