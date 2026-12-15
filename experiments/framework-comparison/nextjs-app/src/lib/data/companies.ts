import {
  companyDataset,
  ownershipDataset,
  sourceDataset,
} from "./fixtures";

import type {
  Company,
  OwnershipRelationship,
  Source,
} from "@corporate-atlas/fixture-validation";

/**
 * Search companies by name, country, industry, or company ID.
 */
export function searchCompanies(query: string): Company[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return companyDataset.companies.filter((company) => {
    return [
      company.id,
      company.name,
      company.country,
      company.industry,
    ].some((value) => value.toLowerCase().includes(normalizedQuery));
  });
}

/**
 * Retrieve a company using its unique ID.
 */
export function getCompanyById(id: string): Company | undefined {
  return companyDataset.companies.find((company) => company.id === id);
}

/**
 * Retrieve ownership relationships involving a company.
 */
export function getCompanyOwnership(id: string): {
  outgoing: OwnershipRelationship[];
  incoming: OwnershipRelationship[];
} {
  const relationships = ownershipDataset.relationships;

  return {
    outgoing: relationships.filter(
      (relationship) => relationship.owner_company_id === id,
    ),
    incoming: relationships.filter(
      (relationship) => relationship.owned_company_id === id,
    ),
  };
}

/**
 * Retrieve evidence sources linked to an ownership relationship.
 */
export function getRelationshipSources(
  relationship: OwnershipRelationship,
): Source[] {
  return sourceDataset.sources.filter((source) =>
    relationship.source_ids.includes(source.id),
  );
}

/**
 * Retrieve a company with its ownership information.
 */
export function getCompanyProfile(id: string) {
  const company = getCompanyById(id);

  if (!company) {
    return undefined;
  }

  const ownership = getCompanyOwnership(id);

  return {
    company,
    ownership: {
      outgoing: ownership.outgoing.map((relationship) => ({
        relationship,
        company: getCompanyById(relationship.owned_company_id),
        sources: getRelationshipSources(relationship),
      })),
      incoming: ownership.incoming.map((relationship) => ({
        relationship,
        company: getCompanyById(relationship.owner_company_id),
        sources: getRelationshipSources(relationship),
      })),
    },
  };
}