export interface DriverRepository {
  findById(id: string): Promise<Driver | null>;
  save(driver: Driver): Promise<void>;
}

export type LicenseClass = "LIGHT" | "HEAVY";

export interface DriverProps {
  readonly id: string;
  readonly name: string;
  readonly licenseClass: "LIGHT" | "HEAVY";
  readonly isAvailable: boolean;
}

export class Driver {
  public readonly id: string;
  public readonly name: string;
  public readonly licenseClass: LicenseClass;
  private _availability: boolean;

  constructor(props: DriverProps) {
    if (!props.name.trim()) {
      throw new Error("Name is required");
    }
    this.id = props.id;
    this.name = props.name;
    this.licenseClass = props.licenseClass;
    this._availability = props.isAvailable;
  }

  get availability(): boolean {
    return this._availability;
  }

  assignToTrip() {
    this._availability = false;
  }

  releaseFromTrip() {
    this._availability = true;
  }
}
