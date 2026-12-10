# Low-Level Design (LLD) in TypeScript

A collection of object-oriented design patterns and real-world machine-coding problems implemented in **TypeScript** and **Node.js**.

---

## Implemented Design Patterns

### Creational Patterns

- **Singleton Pattern** – Ensures a class has only one instance and provides a global point of access to it.
- **Factory Method Pattern** – Defines an interface for creating objects while letting subclasses alter the type of objects created.

### Structural Patterns

- **Adapter Pattern** – Allows incompatible interfaces to work together by wrapping an existing class with a new interface.
- **Decorator Pattern** – Dynamically attaches additional responsibilities to an object without modifying its structure.
- **Facade Pattern** – Provides a simplified, unified interface to a complex subsystem.
- **Proxy Pattern** – Controls access to an original object, allowing actions before or after requests reach it.

### Behavioral Patterns

- **Command Pattern** – Encapsulates a request as an object, enabling parameterization, queuing, and undoable operations.
- **Null Object Pattern** – Replaces `null` checks with a default object that exhibits neutral, do-nothing behavior.
- **Observer Pattern** – Defines a one-to-many dependency so dependent objects are notified automatically when state changes.
- **State Pattern** – Allows an object to alter its behavior when its internal state changes.
- **Strategy Pattern** – Defines a family of interchangeable algorithms and encapsulates each one.
- **Template Method Pattern** – Defines the skeleton of an algorithm in a base class, deferring specific steps to subclasses.

---

### Prerequisites

- [Node.js](https://nodejs.org) (v18+ recommended)
- npm

### Installation & Running Tests

1. Clone the repository:
   ```bash
   git clone git@github.com:hi-shekhar/low_level_design.git
   cd low_level_design
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the test suite:
   ```bash
   npm test
   ```

---
