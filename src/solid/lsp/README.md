# Liskov Substitution Principle (LSP) — Fleet Vehicles Example

> **"Let $\phi(x)$ be a property provable about objects $x$ of type $T$. Then $\phi(y)$ should be true for objects $y$ of type $S$ where $S$ is a subtype of $T$."** — _Barbara Liskov & Jeannette Wing_

## In Simple Words

If a contract or invariant holds for every `FleetVehicle` ($T$), it must also hold for every specific vehicle, like `DieselTruck` or `ElectricVan` ($S$). You should be able to substitute $S$ anywhere $T$ is expected without breaking caller assumptions.

- **$\phi(x)$ (the property/contract):** A guarantee callers rely on (for example, `recordTrip(distanceKm)` advances the odometer on valid input and leaves state untouched on error).
- **$T$ (the base type):** The contract callers depend on (`FleetVehicle`).
- **$S$ (the subtype):** A concrete implementation (`DieselTruck`, `ElectricVan`).

## The Problem

A naive fleet hierarchy forces every vehicle to support fuel-tank operations:

- Putting `refuel()` on a base `FleetVehicle` class forces `ElectricVan` to throw `"Not supported"` or silently no-op.
- Callers end up writing `instanceof` checks or `try/catch` blocks around operations that should be substitutable by contract.

Instead of throwing on unsupported capabilities, this module splits capability contracts (`contracts.ts`) and enforces consistent behavioral invariants (capacity clamping, atomic failure on invalid inputs) across every implementation.

---

## Architecture

```text
                ┌───────────────────────────────┐
                │     operations.ts (Callers)   │
                │  runFleetShift, topUpFuelFleet│
                └───────┬───────────────┬───────┘
                        │               │
         ┌──────────────▼─┐     ┌────────▼──────────────┐
         │  FleetVehicle  │     │ Refuelable /          │
         │  (Contract)    │     │ Rechargeable          │
         └───────▲────────┘     └───────▲───────▲───────┘
                 │                      │       │
        ┌────────┴────────┐    ┌────────┴──┐ ┌──┴──────────┐
        │   DieselTruck   │    │DieselTruck│ │ ElectricVan │
        └─────────────────┘    └───────────┘ └─────────────┘
```

| File                      | Responsibility                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `contracts.ts`            | Defines `FleetVehicle`, `Refuelable`, and `Rechargeable` capability contracts.                    |
| `vehicles/dieselTruck.ts` | Implements `FleetVehicle` and `Refuelable` with clamping and trip invariants.                     |
| `vehicles/electricVan.ts` | Implements `FleetVehicle` and `Rechargeable` with charge-percentage clamping and trip invariants. |
| `operations.ts`           | Substitutable batch operations (`runFleetShift`, `topUpFuelFleet`) with zero runtime type-checks. |
| `main.ts`                 | Runnable lifecycle demo exercising substitutability across mixed fleet vehicles.                  |
| `lsp.test.ts`             | Jest unit tests covering substitutability, clamping, and error invariants.                        |

---

## Folder Structure

```text
lsp/
├── README.md
├── contracts.ts
├── lsp.test.ts
├── main.ts
├── operations.ts
└── vehicles/
    ├── dieselTruck.ts
    └── electricVan.ts

```

---

## How to Run

```bash
npm install
npm run lsp
npm run test-lsp

```

---

## LSP vs. ISP

- **ISP (interface shape):** Keeps `ElectricVan` from being forced to implement `Refuelable`.
- **LSP (behavioral contract):** Ensures every subtype in `runFleetShift` upholds preconditions, postconditions, and non-mutating error behavior.
