import {
  CompanyDatasetSchema,
  OwnershipDatasetSchema,
  SourceDatasetSchema,
  validateDataset,
  type CompanyDataset,
  type OwnershipDataset,
  type SourceDataset,
} from "@corporate-atlas/fixture-validation";

import companiesJson from "../../../../shared/fixtures/companies.json";
import ownershipJson from "../../../../shared/fixtures/ownership-relationships.json";
import sourcesJson from "../../../../shared/fixtures/sources.json";

function loadFixtures() {
  // Validate individual dataset schemas.
  const companies = CompanyDatasetSchema.parse(companiesJson);
  const ownership = OwnershipDatasetSchema.parse(ownershipJson);
  const sources = SourceDatasetSchema.parse(sourcesJson);

  // Validate relationships across all datasets.
  const integrity = validateDataset(companies, ownership, sources);

  if (!integrity.valid) {
    const messages = integrity.issues
      .map((issue) => `${issue.code}: ${issue.message}`)
      .join("\n");

    throw new Error(`Corporate Atlas fixture integrity failed:\n${messages}`);
  }

  return {
    companies,
    ownership,
    sources,
  };
}

const fixtures = loadFixtures();

export const companyDataset: CompanyDataset = fixtures.companies;
export const ownershipDataset: OwnershipDataset = fixtures.ownership;
export const sourceDataset: SourceDataset = fixtures.sources;