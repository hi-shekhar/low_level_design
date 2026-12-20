# Open/Closed Principle (OCP) — Fleet Fuel Costing Example

> **"Software entities (classes, modules, functions, etc.) should be open for extension, but closed for modification."** — _Bertrand Meyer_

## The Problem

A naive fuel/energy calculator branches on fuel type (`if/else` or `switch`):

- Every new powertrain (`Diesel`, `Electric`, `Hydrogen`, `LPG`) forces edits to the core calculation logic.
- Pricing and consumption rules leak into the caller, increasing regression risk across existing fleet types.

Instead of modifying `TripCostCalculator`, this module introduces a `FuelConsumptionStrategy` contract so new powertrains can be added as separate implementations.

---

## Architecture

```text
                ┌───────────────────────────────┐
                │      TripCostCalculator       │
                │  (Closed for modification)    │
                └──────────────┬────────────────┘
                               │ depends on
                               ▼
                ┌───────────────────────────────┐
                │   FuelConsumptionStrategy     │
                │  (Extension point / contract) │
                └──────────────▲────────────────┘
                               │ implemented by
         ┌─────────────────────┼─────────────────────┐
         │                     │                     │
┌────────┴────────┐   ┌────────┴────────┐   ┌────────┴────────┐
│ PetrolStrategy  │   │ ElectricStrategy│   │HydrogenStrategy │
└─────────────────┘   └─────────────────┘   └─────────────────┘
```

| File            | Responsibility                                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `tripCost.ts`   | Defines `TripMetrics`, `FuelConsumptionStrategy`, `TripCostReport`, and the `TripCostCalculator` orchestrator (validation, tax, rounding).   |
| `strategies.ts` | Concrete powertrain implementations (`PetrolStrategy`, `ElectricStrategy`, `HydrogenStrategy`) configured with baseline rate and unit price. |
| `main.ts`       | Runnable example evaluating multiple strategies against the same trip without changing the calculator.                                       |
| `ocp.test.ts`   | Unit tests covering calculations, input validation, and adding a custom strategy without modifying `TripCostCalculator`.                     |

---

## Folder Structure

```text
ocp/
├── README.md
├── main.ts
├── ocp.test.ts
├── strategies.ts
└── tripCost.ts

```

---

## How to Run

```bash
npm install
npm run ocp
npm run test-ocp

```

---

## OCP vs. Strategy Pattern

- **OCP (the goal):** Keep `TripCostCalculator` untouched when introducing new fuel types.
- **Strategy (the mechanism):** Encapsulate each powertrain's consumption and pricing math behind a shared interface.
