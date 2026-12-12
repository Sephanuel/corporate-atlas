# Shared Fixture Validation

## Purpose

This package provides a framework-independent validation layer for Corporate Atlas framework comparison prototypes.

Both the Next.js and SvelteKit prototypes will use the same validation rules and validated fixture datasets.

## Planned Responsibilities

- Validate company fixture schemas.
- Validate ownership relationship schemas.
- Validate source evidence schemas.
- Check unique identifiers and referential integrity.
- Detect invalid ownership relationships and cycles.
- Check consistency between relationship verification status and source evidence.

## Technology

- TypeScript
- Zod
- Node.js built-in test runner

## Status

**Planned — implementation pending.**
