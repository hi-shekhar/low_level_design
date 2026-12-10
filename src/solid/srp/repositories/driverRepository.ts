import { Driver, DriverRepository } from "../domain/driver";

// ============================================================================
// ACTOR: DB TEAM
// Changes ONLY when driver database management is needed.
// ============================================================================

export class InMemoryDriverRepository implements DriverRepository {
  private readonly store = new Map<string, Driver>();

  async findById(id: string): Promise<Driver | null> {
    return this.store.get(id) ?? null;
  }

  async save(driver: Driver): Promise<void> {
    this.store.set(driver.id, driver);
  }
}
