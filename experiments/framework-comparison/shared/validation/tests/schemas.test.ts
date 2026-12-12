import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  CompanySchema,
  OwnershipRelationshipSchema,
  SourceSchema,
  CompanyDatasetSchema,
  OwnershipDatasetSchema,
  SourceDatasetSchema
} from "../src/schemas.js";

const validCompany = {
  id: "COMP-001",
  name: "Atlas Holdings Ltd.",
  country: "India",
  industry: "Conglomerate",
  description: "A fictional parent company.",
  company_type: "private_limited",
  status: "active",
  verification_status: "verified"
};

const validRelationship = {
  id: "REL-001",
  owner_company_id: "COMP-001",
  owned_company_id: "COMP-002",
  ownership_percentage: 75,
  relationship_type: "direct_ownership",
  verification_status: "verified",
  effective_date: "2024-01-01",
  source_ids: ["SRC-001"]
};

const validSource = {
  id: "SRC-001",
  title: "Atlas Energy Ownership Statement",
  publisher: "Atlas Holdings Research Archive",
  source_type: "fictional_corporate_document",
  publication_date: "2024-01-15",
  url: null,
  description: "A fictional source document.",
  verification_status: "verified"
};

describe("CompanySchema", () => {
  it("accepts a valid company record", () => {
    assert.equal(CompanySchema.safeParse(validCompany).success, true);
  });

  it("rejects a company without an ID", () => {
    const invalidCompany = {
      ...validCompany,
      id: ""
    };

    assert.equal(
      CompanySchema.safeParse(invalidCompany).success,
      false
    );
  });

  it("rejects an unsupported company status", () => {
    const invalidCompany = {
      ...validCompany,
      status: "inactive"
    };

    assert.equal(
      CompanySchema.safeParse(invalidCompany).success,
      false
    );
  });

  it("rejects unexpected fields", () => {
    const invalidCompany = {
      ...validCompany,
      unexpected_field: "not allowed"
    };

    assert.equal(
      CompanySchema.safeParse(invalidCompany).success,
      false
    );
  });
});

describe("OwnershipRelationshipSchema", () => {
  it("accepts a valid ownership relationship", () => {
    assert.equal(
      OwnershipRelationshipSchema.safeParse(validRelationship).success,
      true
    );
  });

  it("rejects an ownership percentage below zero", () => {
    const invalidRelationship = {
      ...validRelationship,
      ownership_percentage: -5
    };

    assert.equal(
      OwnershipRelationshipSchema.safeParse(invalidRelationship).success,
      false
    );
  });

  it("rejects an ownership percentage above 100", () => {
    const invalidRelationship = {
      ...validRelationship,
      ownership_percentage: 105
    };

    assert.equal(
      OwnershipRelationshipSchema.safeParse(invalidRelationship).success,
      false
    );
  });

  it("rejects an invalid calendar date", () => {
    const invalidRelationship = {
      ...validRelationship,
      effective_date: "2024-02-30"
    };

    assert.equal(
      OwnershipRelationshipSchema.safeParse(invalidRelationship).success,
      false
    );
  });

  it("rejects an empty source ID list", () => {
    const invalidRelationship = {
      ...validRelationship,
      source_ids: []
    };

    assert.equal(
      OwnershipRelationshipSchema.safeParse(invalidRelationship).success,
      false
    );
  });
});

describe("SourceSchema", () => {
  it("accepts a valid source record", () => {
    assert.equal(SourceSchema.safeParse(validSource).success, true);
  });

  it("accepts a null source URL", () => {
    assert.equal(
      SourceSchema.safeParse(validSource).success,
      true
    );
  });

  it("rejects an invalid source URL", () => {
    const invalidSource = {
      ...validSource,
      url: "not-a-valid-url"
    };

    assert.equal(
      SourceSchema.safeParse(invalidSource).success,
      false
    );
  });

  it("rejects an invalid publication date", () => {
    const invalidSource = {
      ...validSource,
      publication_date: "2024-13-01"
    };

    assert.equal(
      SourceSchema.safeParse(invalidSource).success,
      false
    );
  });
});

describe("Dataset schemas", () => {
  it("accepts a valid company dataset", () => {
    const dataset = {
      dataset_version: "1.0.0",
      dataset_type: "fictional_test_data",
      companies: [validCompany]
    };

    assert.equal(
      CompanyDatasetSchema.safeParse(dataset).success,
      true
    );
  });

  it("accepts a valid ownership dataset", () => {
    const dataset = {
      dataset_version: "1.0.0",
      relationships: [validRelationship]
    };

    assert.equal(
      OwnershipDatasetSchema.safeParse(dataset).success,
      true
    );
  });

  it("accepts a valid source dataset", () => {
    const dataset = {
      dataset_version: "1.0.0",
      sources: [validSource]
    };

    assert.equal(
      SourceDatasetSchema.safeParse(dataset).success,
      true
    );
  });
});
