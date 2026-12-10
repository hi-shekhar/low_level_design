# Single Responsibility Principle (SRP) — Fleet Management Example

> **"A module should be responsible to one, and only one, actor."** — _Robert C. Martin_

## The Problem (What SRP Is _Not_)

SRP does **not** mean _"a class should only have one method."_  
It means a class should only have **one reason to change**—tied to a single business stakeholder (actor).

In a naive fleet system, developers often create a single `VehicleManager` "God Class" that handles dispatch, garage repairs, tax depreciation, and database queries. When the Accounting team changes tax rules, they risk breaking Dispatch logic.

---

## Architecture & Actors

This example separates a **Fleet Management System** by the **four distinct teams (actors)** who request changes:

```text
                    ┌─────────────────────────┐
                    │     Domain Entities     │
                    │  (Vehicle, Driver)      │
                    └───────────▲─────────────┘
                                │
       ┌────────────────────────┼────────────────────────┐
       │                        │                        │
┌──────┴───────┐         ┌──────┴───────┐         ┌──────┴───────┐
│   Dispatch   │         │ Maintenance  │         │   Finance    │
│   Service    │         │   Service    │         │   Service    │
└──────┬───────┘         └──────┬───────┘         └──────────────┘
       │                        │                  Actor: Accounting
       ▼                        ▼                  (Pure calculations)
┌───────────────────────────────────────┐
│     Vehicle & Driver Repositories     │
└───────────────────────────────────────┘
 Actor: Database / Infrastructure Team
```

| File / Layer                      | Actor (Who Requests Changes?) | Single Responsibility                                                           |
| :-------------------------------- | :---------------------------- | :------------------------------------------------------------------------------ |
| `domain/vehicle.ts` & `driver.ts` | Core Domain Rules             | Holds entity state and enforces invariants (e.g., valid odometer readings).     |
| `services/dispatchService.ts`     | **Fleet Operations**          | Assigns available drivers to available vehicles.                                |
| `services/maintenanceService.ts`  | **Garage / Mechanics**        | Tracks service intervals and schedules vehicle repairs.                         |
| `services/fleetFinanceService.ts` | **Accounting / Finance**      | Calculates asset depreciation and fuel cost per km.                             |
| `repositories/*Repo.ts`           | **Database / Infra Team**     | Persists and retrieves entities without leaking DB details into business logic. |

---

## Folder Structure

```text
src/solid/srp/
├── README.md
├── domain/
│   ├── driver.ts                  # Driver entity & availability state
│   └── vehicle.ts                 # Vehicle entity & mileage invariants
├── repositories/
│   ├── driverRepository.ts        # Driver persistence interface + In-Memory DB
│   └── vehicleRepository.ts       # Vehicle persistence interface + In-Memory DB
├── services/
│   ├── dispatchService.ts         # Actor: Fleet Operations
│   ├── fleetFinanceService.ts     # Actor: Accounting / Finance
│   └── maintenanceService.ts      # Actor: Garage / Maintenance
└── main.ts                        # End-to-end lifecycle demonstration
```

---

## How to Run

```bash
npm install
npm run srp
```

## Key Interview Takeaways

1. **Separate Data from Behavior:** Entities (`Vehicle`) protect their own state invariants, while Services orchestrate cross-entity workflows.
2. **Isolate Side Effects:** `FleetFinanceService` uses pure functions with zero DB dependencies, making it effortless to unit test.
3. **Prepare for DIP:** Services depend on `VehicleRepository` interfaces rather than concrete storage classes.
