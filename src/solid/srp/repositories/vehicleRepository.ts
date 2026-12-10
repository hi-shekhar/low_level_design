import { Vehicle, VehicleRepository } from "../domain/vehicle";

// ============================================================================
// ACTOR: INFRASTRUCTURE / DB TEAM
// Changes ONLY when vehicle database management is needed.
// ============================================================================

export class InMemoryVehicleRepository implements VehicleRepository {
  private readonly store = new Map<string, Vehicle>();

  async findById(id: string): Promise<Vehicle | null> {
    return this.store.get(id) ?? null;
  }

  async save(vehicle: Vehicle): Promise<void> {
    this.store.set(vehicle.id, vehicle);
  }
}
