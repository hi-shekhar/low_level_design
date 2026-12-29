import { TripDispatchRecord, TripLedger } from "../contracts";

export class InMemoryTripLedger implements TripLedger {
  private readonly records: TripDispatchRecord[] = [];

  record(entry: TripDispatchRecord): void {
    this.records.push(entry);
  }

  listAll(): readonly TripDispatchRecord[] {
    return [...this.records];
  }
}
