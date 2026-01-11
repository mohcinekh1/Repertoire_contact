# 🧩 Hexagonal Architecture (Ports & Adapters)

This backend follows the **Hexagonal Architecture** (also known as **Ports & Adapters**).
The goal is to **isolate business logic from technical concerns** such as frameworks,
databases, and external services.

---

## 🎯 Core Principle

> **Business logic must not depend on frameworks or databases.**  
> Infrastructure and delivery mechanisms depend on the business, not the other way around.

This makes the system easier to test, maintain, and evolve.

---

## 🧠 Layers Overview

```
           ┌──────────────────────┐
           │      API Layer        │
           │ (Controllers, Routes) │
           └──────────┬───────────┘
                      │
        ┌─────────────▼─────────────┐
        │        Core Layer          │
        │ (Entities, Use-Cases)     │
        └─────────────┬─────────────┘
                      │
           ┌──────────▼───────────┐
           │   Infrastructure     │
           │ (DB, Repositories)   │
           └──────────────────────┘
```

---

## 🧠 Core Layer (Domain)

**Location:** `src/core/`

Contains:

- Domain entities (`Contact`, `Relationship`)
- Use-cases (AddFriend, BlockContact, etc.)
- Repository interfaces (ports)

Characteristics:

- No Express
- No Neo4j
- No HTTP concepts

This layer represents the **pure business rules**.

---

## 🔌 Ports (Interfaces)

**Location:** `src/core/repositories/`

Ports define **what the domain needs**, not how it is implemented.

Example:

```ts
export interface IRelationshipRepository {
  add(fromId: string, toId: string, type: RelationType): Promise<void>;
  findRelation(fromId: string, toId: string): Promise<Relation | null>;
}
```

The core layer depends **only on these interfaces**.

---

## 🔁 Adapters (Infrastructure)

**Location:** `src/infra/`

Adapters implement the ports using real technologies:

- Neo4j repositories
- Database connections
- External services

Example:

```
infra/repositories/RelationshipNeo4j.ts
```

Infrastructure can be replaced without touching business logic.

---

## 🌐 API Layer (Driving Adapters)

**Location:** `src/api/`

Responsibilities:

- Handle HTTP requests
- Validate input
- Call use-cases
- Format HTTP responses

The API layer **does not contain business logic**.

---

## 🔄 Dependency Rule (Most Important)

```
API  ─────▶  Core  ◀─────  Infrastructure
```

- Core has no dependencies on API or Infra
- Infrastructure depends on Core interfaces
- API orchestrates use-cases

This keeps the system **framework-agnostic**.

---

## ✅ Benefits in This Project

- Business rules are fully testable
- Neo4j can be replaced without rewriting use-cases
- Relationship priority logic lives in the domain
- History relations (`WAS_*`) can be added safely
- Frontend changes do not affect core logic

---

## 🏁 Summary

Hexagonal Architecture ensures:

- Strong separation of concerns
- Long-term maintainability
- Clear domain modeling
- Production-ready backend design
