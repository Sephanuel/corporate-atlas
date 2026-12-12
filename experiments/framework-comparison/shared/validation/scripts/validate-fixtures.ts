import { readFile } from "node:fs/promises";

import {
  CompanyDatasetSchema,
  OwnershipDatasetSchema,
  SourceDatasetSchema
} from "../src/schemas.js";

import { validateDataset } from "../src/integrity.js";

/**
 * Reads and parses a JSON fixture file.
 */
async function loadJson(path: string): Promise<unknown> {
  const content = await readFile(new URL(path, import.meta.url), "utf8");

  return JSON.parse(content);
}

/**
 * Prints Zod validation errors in a readable format.
 */
function printSchemaErrors(
  label: string,
  issues: { path: PropertyKey[]; message: string }[]
): void {
  console.error(`\n${label} schema validation failed:`);

  for (const issue of issues) {
    const field = issue.path.length
      ? issue.path.map(String).join(".")
      : "(root)";

    console.error(`  - ${field}: ${issue.message}`);
  }
}

/**
 * Main fixture validation process.
 */
async function main(): Promise<void> {
  console.log("Corporate Atlas — Fixture Validation");
  console.log("-------------------------------------");

  try {
    // 1. Load the fixture files.

    const [rawCompanies, rawOwnership, rawSources] =
      await Promise.all([
        loadJson("../../fixtures/companies.json"),
        loadJson("../../fixtures/ownership-relationships.json"),
        loadJson("../../fixtures/sources.json")
      ]);

    console.log("\nFixture files loaded successfully.");

    // 2. Validate individual dataset structures.

    const companyResult =
      CompanyDatasetSchema.safeParse(rawCompanies);

    const ownershipResult =
      OwnershipDatasetSchema.safeParse(rawOwnership);

    const sourceResult =
      SourceDatasetSchema.safeParse(rawSources);

    let schemaFailed = false;

    if (!companyResult.success) {
      printSchemaErrors("Companies", companyResult.error.issues);
      schemaFailed = true;
    }

    if (!ownershipResult.success) {
      printSchemaErrors("Ownership relationships", ownershipResult.error.issues);
      schemaFailed = true;
    }

    if (!sourceResult.success) {
      printSchemaErrors("Sources", sourceResult.error.issues);
      schemaFailed = true;
    }

    if (schemaFailed) {
      throw new Error("One or more fixture schemas failed validation.");
    }

    console.log("All fixture schemas passed.");

    // 3. Validate cross-record integrity.

    const integrityResult = validateDataset(
      companyResult.data,
      ownershipResult.data,
      sourceResult.data
    );

    if (!integrityResult.valid) {
      console.error("\nDataset integrity validation failed:");

      for (const issue of integrityResult.issues) {
        const record = issue.record_id
          ? ` [${issue.record_id}]`
          : "";

        console.error(
          `  - ${issue.code}${record}: ${issue.message}`
        );
      }

      throw new Error("Dataset integrity validation failed.");
    }

    console.log("Dataset integrity validation passed.");

    // 4. Print a summary.

    console.log("\nValidation Summary");
    console.log("------------------");
    console.log(
      `Companies: ${companyResult.data.companies.length}`
    );
    console.log(
      `Ownership relationships: ${ownershipResult.data.relationships.length}`
    );
    console.log(
      `Sources: ${sourceResult.data.sources.length}`
    );

    console.log("\nRESULT: All fixture validations passed.");
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    console.error(`\nVALIDATION FAILED: ${message}`);

    process.exitCode = 1;
  }
}

main();
