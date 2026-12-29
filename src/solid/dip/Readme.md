# Dependency Inversion Principle (DIP) — Fleet Dispatch Example

> **"High-level modules should not import anything from low-level modules. Both should depend on abstractions (e.g., interfaces)."** — _Robert C. Martin_

## The Problem

A tightly coupled dispatch service hardcodes infrastructure details inside business logic:

- Instantiating HTTP pricing clients, SQL repositories, or file writers inside `DispatchService` forces edits to dispatch rules whenever storage or pricing changes.
- Unit testing requires live network/DB setup or monkey-patching instead of clean doubles.

Instead of depending on concrete adapters, this module defines abstractions (`contracts.ts`), keeps policy in `dispatchService.ts`, and wires concrete implementations at the composition root (`main.ts`).

---

## Architecture

```text
                      ┌───────────────────────────────┐
                      │       main.ts (Wiring)        │
                      └───────┬───────────────┬───────┘
                              │               │
                 ┌────────────▼──┐     ┌──────▼────────┐
                 │DispatchService│     │   Adapters    │
                 │ (High-level)  │     │  (Low-level)  │
                 └───────┬───────┘     └──────▲────────┘
                         │                    │
                         ▼                    │
                 ┌──────────────────────────────┴┐
                 │         contracts.ts          │
                 │ FuelPriceProvider · TripLedger│
                 └───────────────────────────────┘
```

| File                                  | Responsibility                                                                     |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| `contracts.ts`                        | Defines `FuelPriceProvider`, `TripLedger`, and trip request/record types.          |
| `dispatchService.ts`                  | High-level dispatch policy: validation, cost estimation, and ledger recording.     |
| `adapters/staticFuelPriceProvider.ts` | Low-level `FuelPriceProvider` adapter backed by a vehicle-to-price map.            |
| `adapters/inMemoryTripLedger.ts`      | Low-level `TripLedger` adapter storing records in memory with defensive copies.    |
| `main.ts`                             | Composition root wiring adapters into `DispatchService` and running a sample flow. |
| `dip.test.ts`                         | Jest unit tests verifying injected adapters, spies/doubles, and atomic validation. |

---

## Folder Structure

```text
dip/
├── README.md
├── adapters/
│   ├── inMemoryTripLedger.ts
│   └── staticFuelPriceProvider.ts
├── contracts.ts
├── dip.test.ts
├── dispatchService.ts
└── main.ts

```

---

## How to Run

```bash
npm install
npm run dip
npm run test-dip

```

---

## DIP vs. DI

- **DIP (boundary rule):** High-level policy owns the abstractions (`contracts.ts`) so low-level adapters depend inward.
- **DI (wiring mechanism):** Passing concrete adapters into `new DispatchService(...)` at the composition root (`main.ts`).
