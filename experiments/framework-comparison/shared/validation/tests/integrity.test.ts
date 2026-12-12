import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { validateDataset } from "../src/integrity.js";

import type {
  CompanyDataset,
  OwnershipDataset,
  SourceDataset
} from "../src/schemas.js";

const companies: CompanyDataset = {
  dataset_version: "1.0.0",
  dataset_type: "fictional_test_data",
  companies: [
    {
      id: "COMP-001",
      name: "Atlas Holdings Ltd.",
      country: "India",
      industry: "Conglomerate",
      description: "Fictional parent company.",
      company_type: "private_limited",
      status: "active",
      verification_status: "verified"
    },
    {
      id: "COMP-002",
      name: "Atlas Energy Ltd.",
      country: "India",
      industry: "Energy",
      description: "Fictional energy company.",
      company_type: "private_limited",
      status: "active",
      verification_status: "verified"
    },
    {
      id: "COMP-003",
      name: "Atlas Foods Ltd.",
      country: "India",
      industry: "Food Processing",
      description: "Fictional food company.",
      company_type: "private_limited",
      status: "active",
      verification_status: "verified"
    }
  ]
};

const ownership: OwnershipDataset = {
  dataset_version: "1.0.0",
  relationships: [
    {
      id: "REL-001",
      owner_company_id: "COMP-001",
      owned_company_id: "COMP-002",
      ownership_percentage: 75,
      relationship_type: "direct_ownership",
      verification_status: "verified",
      effective_date: "2024-01-01",
      source_ids: ["SRC-001"]
    }
  ]
};

const sources: SourceDataset = {
  dataset_version: "1.0.0",
  sources: [
    {
      id: "SRC-001",
      title: "Atlas Energy Ownership Statement",
      publisher: "Atlas Holdings Research Archive",
      source_type: "fictional_corporate_document",
      publication_date: "2024-01-15",
      url: null,
      description: "Fictional verified source.",
      verification_status: "verified"
    },
    {
      id: "SRC-002",
      title: "Atlas Foods Ownership Report",
      publisher: "Atlas Industry Research",
      source_type: "fictional_research_report",
      publication_date: "2024-03-15",
      url: null,
      description: "Fictional reported source.",
      verification_status: "reported"
    }
  ]
};

function hasIssue(
  result: ReturnType<typeof validateDataset>,
  code: string
): boolean {
  return result.issues.some((issue) => issue.code === code);
}

describe("validateDataset", () => {
  it("accepts a valid dataset", () => {
    const result = validateDataset(companies, ownership, sources);

    assert.equal(result.valid, true);
    assert.equal(result.issues.length, 0);
  });

  it("accepts a company without ownership relationships", () => {
    const result = validateDataset(
      companies,
      {
        dataset_version: "1.0.0",
        relationships: []
      },
      sources
    );

    assert.equal(result.valid, true);
  });

  it("rejects duplicate company IDs", () => {
    const invalidCompanies: CompanyDataset = {
      ...companies,
      companies: [
        ...companies.companies,
        companies.companies[0]
      ]
    };

    const result = validateDataset(
      invalidCompanies,
      ownership,
      sources
    );

    assert.equal(
      hasIssue(result, "DUPLICATE_COMPANY_ID"),
      true
    );
  });

  it("rejects unknown owner company references", () => {
    const invalidOwnership: OwnershipDataset = {
      ...ownership,
      relationships: [
        {
          ...ownership.relationships[0],
          owner_company_id: "COMP-999"
        }
      ]
    };

    const result = validateDataset(
      companies,
      invalidOwnership,
      sources
    );

    assert.equal(
      hasIssue(result, "UNKNOWN_OWNER_COMPANY"),
      true
    );
  });

  it("rejects unknown owned company references", () => {
    const invalidOwnership: OwnershipDataset = {
      ...ownership,
      relationships: [
        {
          ...ownership.relationships[0],
          owned_company_id: "COMP-999"
        }
      ]
    };

    const result = validateDataset(
      companies,
      invalidOwnership,
      sources
    );

    assert.equal(
      hasIssue(result, "UNKNOWN_OWNED_COMPANY"),
      true
    );
  });

  it("rejects self-ownership", () => {
    const invalidOwnership: OwnershipDataset = {
      ...ownership,
      relationships: [
        {
          ...ownership.relationships[0],
          owned_company_id: "COMP-001"
        }
      ]
    };

    const result = validateDataset(
      companies,
      invalidOwnership,
      sources
    );

    assert.equal(hasIssue(result, "SELF_OWNERSHIP"), true);
  });

  it("rejects duplicate ownership relationships", () => {
    const invalidOwnership: OwnershipDataset = {
      ...ownership,
      relationships: [
        ...ownership.relationships,
        {
          ...ownership.relationships[0],
          id: "REL-002"
        }
      ]
    };

    const result = validateDataset(
      companies,
      invalidOwnership,
      sources
    );

    assert.equal(
      hasIssue(result, "DUPLICATE_OWNERSHIP_RELATIONSHIP"),
      true
    );
  });

  it("rejects unknown source references", () => {
    const invalidOwnership: OwnershipDataset = {
      ...ownership,
      relationships: [
        {
          ...ownership.relationships[0],
          source_ids: ["SRC-999"]
        }
      ]
    };

    const result = validateDataset(
      companies,
      invalidOwnership,
      sources
    );

    assert.equal(
      hasIssue(result, "UNKNOWN_SOURCE_REFERENCE"),
      true
    );
  });

  it("rejects verified relationships linked to reported sources", () => {
    const invalidOwnership: OwnershipDataset = {
      ...ownership,
      relationships: [
        {
          ...ownership.relationships[0],
          source_ids: ["SRC-002"]
        }
      ]
    };

    const result = validateDataset(
      companies,
      invalidOwnership,
      sources
    );

    assert.equal(
      hasIssue(result, "VERIFICATION_STATUS_MISMATCH"),
      true
    );
  });

  it("rejects ownership cycles", () => {
    const cyclicOwnership: OwnershipDataset = {
      dataset_version: "1.0.0",
      relationships: [
        {
          ...ownership.relationships[0]
        },
        {
          id: "REL-002",
          owner_company_id: "COMP-002",
          owned_company_id: "COMP-003",
          ownership_percentage: 40,
          relationship_type: "direct_ownership",
          verification_status: "verified",
          effective_date: "2024-02-01",
          source_ids: ["SRC-001"]
        },
        {
          id: "REL-003",
          owner_company_id: "COMP-003",
          owned_company_id: "COMP-001",
          ownership_percentage: 20,
          relationship_type: "direct_ownership",
          verification_status: "verified",
          effective_date: "2024-03-01",
          source_ids: ["SRC-001"]
        }
      ]
    };

    const result = validateDataset(
      companies,
      cyclicOwnership,
      sources
    );

    assert.equal(hasIssue(result, "OWNERSHIP_CYCLE"), true);
  });
});
