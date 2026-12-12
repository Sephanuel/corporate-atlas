Corporate Atlas — Shared Fixture Validation Design

Document ID: CA-ARCH-002
Version: 0.1
Status: Proposed
Scope: Framework comparison prototype

1. Purpose

Define a reusable validation system for the shared fictional corporate dataset used by the Next.js and SvelteKit prototypes.

The validation system will enforce consistent data structures, references, ownership constraints and evidence semantics across both implementations.

2. Architecture Decision

Decision: Use a shared TypeScript validation package.

Package name: "@corporate-atlas/fixture-validation"

Both framework prototypes will consume the same validation package.

The package will be maintained independently of either framework.

3. Technology

- TypeScript
- Zod for runtime schema validation
- Node.js for fixture validation scripts
- Node.js built-in test runner for automated tests
- npm workspaces for local package management

4. Directory Structure

framework-comparison/
├── package.json
├── shared/
│   ├── fixtures/
│   └── validation/
│       ├── package.json
│       ├── src/
│       │   ├── schemas.ts
│       │   ├── integrity.ts
│       │   └── index.ts
│       ├── scripts/
│       │   └── validate-fixtures.ts
│       └── tests/
│           └── integrity.test.ts
├── nextjs/
├── sveltekit/
└── results/

5. Validation Responsibilities

5.1 Schema validation

Validate individual company, relationship and source records.

Checks include:

- Required fields.
- Field types.
- Permitted enumerations.
- Ownership percentage bounds.
- Valid calendar dates.
- Nullable optional URLs.

5.2 Referential integrity

Validate relationships between datasets.

Checks include:

- Unique company identifiers.
- Unique relationship identifiers.
- Unique source identifiers.
- Valid owner and owned-company references.
- Valid source references.

5.3 Ownership integrity

Check for:

- Self-ownership.
- Duplicate relationships.
- Invalid ownership percentages.
- Ownership cycles.

The initial prototype will support direct ownership only. Indirect ownership calculations are outside its scope.

5.4 Evidence consistency

The prototype will distinguish verified and reported records.

Under the initial strict validation policy, a relationship labelled verified must reference only sources labelled verified.

Reported relationships remain valid records and must be visibly distinguished from verified relationships.

This rule tests internal consistency. It does not independently prove real-world truth.

6. Validation Interface

The package should expose reusable functions and schemas.

Proposed interface:

- "CompanySchema"
- "OwnershipRelationshipSchema"
- "SourceSchema"
- "validateDataset()"

The dataset validator should accept company, relationship and source collections and return structured validation results.

It should not depend on Next.js, SvelteKit, browser APIs or framework-specific objects.

7. Automated Testing

Use the Node.js built-in test runner.

Test valid and invalid cases, including:

- Valid dataset.
- Duplicate IDs.
- Unknown company references.
- Unknown source references.
- Invalid ownership percentages.
- Invalid dates.
- Evidence-status inconsistencies.
- Self-ownership.
- Duplicate ownership relationships.
- Independent companies without ownership relationships.

Both prototypes must produce equivalent results using the same shared package.

8. Execution and Integration

The experiment will use npm workspaces to manage the validation package and both framework applications.

A common validation command will check the shared fixture files.

The framework applications will import the shared package through its workspace dependency.

9. Constraints

- No duplicated validation logic between frameworks.
- No direct mutation of fixture records during validation.
- No fabricated source URLs.
- No framework-specific business rules.
- No external database required for fixture validation.
- Validation failures must provide actionable error messages.

10. Acceptance Criteria

The validation architecture is considered implemented when:

1. All fixture files pass structural validation.
2. Referential integrity checks pass.
3. Invalid test cases are correctly rejected.
4. Valid independent-company records are accepted.
5. Evidence status inconsistencies are rejected.
6. Both prototypes consume the same validation package.
7. Validation can run from a documented command.

11. Current Status

Status: Design proposed; implementation pending.

Next action: Create the npm workspace and implement the shared validation package.

---

Engineering principle: Business data integrity must be independent of the frontend framework.