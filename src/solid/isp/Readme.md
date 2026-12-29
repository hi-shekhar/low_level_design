# Interface Segregation Principle (ISP) — Fleet Clients Example

> **"Clients should not be forced to depend upon interfaces that they do not use."** — _Robert C. Martin_

## The Problem

A fat fleet interface forces unrelated capabilities onto every vehicle and client:

- Putting `drive()`, `refuel()`, `recharge()`, and `runDiagnostics()` on one interface forces `ElectricVan` to fake/throw on refueling or `ServiceTruck` to depend on charging docks.
- Callers end up coupled to methods they never invoke, widening mock surfaces and blast radius on edits.

Instead of a monolithic interface, this module splits narrow capability contracts (`contracts.ts`) and wires each client (`operations.ts`) strictly to the role it needs.

---

## Architecture

```text
                ┌───────────────────────────────────────────────┐
                │            operations.ts (Clients)            │
                │ dispatchRoutes · refuelAtPump · chargeAtDock  │
                └───────┬───────────────┬───────────────┬───────┘
                        │               │               │
                 ┌──────▼──────┐ ┌───────▼──────┐ ┌───────▼──────┐
                 │  Drivable   │ │  Refuelable  │ │ Rechargeable │
                 └──────▲──────┘ └───────▲──────┘ └───────▲──────┘
                        │               │                │
               ┌────────┴────────┐      │         ┌──────┴──────┐
               │  ServiceTruck   │──────┘         │ ElectricVan │
               └─────────────────┘                └─────────────┘
```

| File                       | Responsibility                                                                                             |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `contracts.ts`             | Defines narrow interfaces (`Identifiable`, `Drivable`, `Refuelable`, `Rechargeable`, `DiagnosticCapable`). |
| `vehicles/serviceTruck.ts` | Implements `Drivable`, `Refuelable`, and `DiagnosticCapable` with capacity clamping.                       |
| `vehicles/electricVan.ts`  | Implements `Drivable`, `Rechargeable`, and `DiagnosticCapable` with charge clamping.                       |
| `operations.ts`            | Role-scoped clients (`dispatchRoutes`, `refuelAtPump`, `chargeAtDock`, `inspectFleet`).                    |
| `main.ts`                  | Runnable demo exercising each client against only its capable fleet vehicles.                              |
| `isp.test.ts`              | Jest unit tests covering routing, isolated fueling/charging, and diagnostics.                              |

---

## Folder Structure

```text
isp/
├── README.md
├── contracts.ts
├── isp.test.ts
├── main.ts
├── operations.ts
└── vehicles/
    ├── electricVan.ts
    └── serviceTruck.ts

```

---

## How to Run

```bash
npm install
npm run isp
npm run test-isp

```

---

## ISP vs. LSP

- **ISP (consumer surface):** Keeps clients from depending on methods they do not use (e.g., `refuelAtPump` only knows `Refuelable`).
- **LSP (substitutability):** Ensures every implementation behind a contract actually satisfies its behavioral rules without surprises.
