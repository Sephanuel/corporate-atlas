# Shared Fixture Validation

- **Package:** `@corporate-atlas/fixture-validation`
- **Version:** `0.1.0`
**Status:** Implemented and runtime verified

## 1. Purpose

This package provides framework-independent validation for Corporate Atlas's
framework comparison experiments.

Both the Next.js and SvelteKit prototypes will use the same:

- Fixture data
- Data schemas
- Type definitions
- Dataset integrity rules
- Automated validation tests

This prevents framework-specific implementations from introducing
inconsistent data structures or validation behaviour.

## 2. Technology

| Technology | Purpose |
|---|---|
| TypeScript | Type safety |
| Zod | Runtime schema validation |
| TSX | Execute TypeScript scripts and tests |
| Node.js test runner | Automated tests |
| Node.js types | Type definitions for Node.js APIs |

## 3. Package Structure

```text
shared/validation/
├── package.json
├── tsconfig.json
├── README.md
├── src/
│   ├── index.ts
│   ├── schemas.ts
│   └── integrity.ts
├── tests/
│   ├── schemas.test.ts
│   └── integrity.test.ts
└── scripts/
    └── validate-fixtures.ts

    ## 4. Implementation

### `src/schemas.ts`

Defines the Zod schemas and inferred TypeScript types for:

- Company records
- Ownership relationship records
- Source evidence records
- Dataset structures

### `src/integrity.ts`

Performs cross-record validation, including:

- Duplicate record IDs
- Unknown company references
- Self-ownership
- Duplicate ownership relationships
- Unknown source references
- Verification-status consistency
- Ownership cycles

### `src/index.ts`

Provides the package's public exports.

### `scripts/validate-fixtures.ts`

Loads the shared JSON fixtures, validates their schemas, and runs dataset integrity checks.

### `tests/`

Contains automated schema and integrity tests.

## 5. Running checks

Run these commands from the `experiments/framework-comparison` directory.

### Install dependencies

```bash
npm install