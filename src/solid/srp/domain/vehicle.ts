export interface VehicleRepository {
  findById(id: string): Promise<Vehicle | null>;
  save(vehicle: Vehicle): Promise<void>;
}

export type VehicleStatus = "AVAILABLE" | "IN_TRANSIT" | "IN_MAINTENANCE";

export interface VehicleProps {
  readonly id: string;
  readonly licensePlate: string;
  readonly model: string;
  readonly purchasePrice: number;
  readonly odometerKm: number;
  readonly lastServiceOdometerKm: number;
  readonly status: VehicleStatus;
}

export class Vehicle {
  public readonly id: string;
  public readonly licensePlate: string;
  public readonly model: string;
  public readonly purchasePrice: number;
  private _odometerKm: number;
  private _lastServiceOdometerKm: number;
  private _status: VehicleStatus;

  constructor(props: VehicleProps) {
    if (!props.licensePlate.trim()) {
      throw new Error("License plate is required");
    }

    if (props.purchasePrice <= 0) {
      throw new Error("Purchase price must be positive");
    }

    if (props.odometerKm < 0 || props.lastServiceOdometerKm < 0) {
      throw new Error("Odometer values cannot be negative");
    }

    if (props.odometerKm < props.lastServiceOdometerKm) {
      throw new Error(
        "Current odometer cannot be less than last service odometer",
      );
    }

    this.id = props.id;
    this.licensePlate = props.licensePlate;
    this.model = props.model;
    this.purchasePrice = props.purchasePrice;
    this._odometerKm = props.odometerKm;
    this._lastServiceOdometerKm = props.lastServiceOdometerKm;
    this._status = props.status;
  }

  get odometerKm(): number {
    return this._odometerKm;
  }

  get lastServiceOdometerKm(): number {
    return this._lastServiceOdometerKm;
  }

  get status(): VehicleStatus {
    return this._status;
  }

  // Transitions vehicle from AVAILABLE to IN_TRANSIT.
  markInTransit(): void {
    if (this._status !== "AVAILABLE") {
      throw new Error(
        `Vehicle ${this.licensePlate} is ${this._status}, cannot mark as IN_TRANSIT`,
      );
    }
    this._status = "IN_TRANSIT";
  }

  // Transitions vehicle from IN_TRANSIT to AVAILABLE
  markAvailable(): void {
    if (this._status === "IN_MAINTENANCE") {
      throw new Error(
        `Vehicle ${this.licensePlate} is in maintenance; use recordService() to make it available`,
      );
    }
    this._status = "AVAILABLE";
  }

  // Transitions vehicle to IN_MAINTENANCE.
  sendToMaintenance(): void {
    if (this._status === "IN_TRANSIT") {
      throw new Error(
        `Cannot send vehicle ${this.licensePlate} to maintenance while IN_TRANSIT`,
      );
    }
    this._status = "IN_MAINTENANCE";
  }

  // Mechanic services the truck _lastServiceOdometerKm, and returns vehicle to AVAILABLE.
  recordService(currentOdometerKm: number): void {
    if (currentOdometerKm < this._odometerKm) {
      throw new Error("Service odometer cannot be less than current odometer");
    }
    this._odometerKm = currentOdometerKm;
    this._lastServiceOdometerKm = currentOdometerKm;
    this._status = "AVAILABLE";
  }

  // Completes an active trip, adds driven distance, and returns vehicle to AVAILABLE.
  recordTrip(distanceKm: number): void {
    if (this._status !== "IN_TRANSIT") {
      throw new Error(
        `Cannot record trip for vehicle ${this.licensePlate} while status is ${this._status}`,
      );
    }
    if (distanceKm <= 0) {
      throw new Error("Trip distance must be greater than zero");
    }
    this._odometerKm += distanceKm;
    this._status = "AVAILABLE";
  }
}
