import type {
  CompanyDataset,
  OwnershipDataset,
  SourceDataset
} from "./schemas.js";

/**
 * Describes an integrity issue found across fixture records.
 */
export interface IntegrityIssue {
  code: string;
  message: string;
  record_id?: string;
}

/**
 * Result returned by the complete dataset integrity check.
 */
export interface DatasetValidationResult {
  valid: boolean;
  issues: IntegrityIssue[];
}

/**
 * Checks whether a collection of IDs contains duplicates.
 */
function findDuplicateIds(ids: string[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const id of ids) {
    if (seen.has(id)) {
      duplicates.add(id);
    }

    seen.add(id);
  }

  return [...duplicates];
}

/**
 * Detects directed cycles in the ownership graph.
 *
 * Each edge represents:
 * owner company -> owned company
 */
function findOwnershipCycles(
  relationships: OwnershipDataset["relationships"]
): string[][] {
  const graph = new Map<string, string[]>();

  for (const relationship of relationships) {
    const children = graph.get(relationship.owner_company_id) ?? [];

    children.push(relationship.owned_company_id);
    graph.set(relationship.owner_company_id, children);
  }

  const visited = new Set<string>();
  const activePath = new Set<string>();
  const cycles: string[][] = [];

  function visit(companyId: string, path: string[]): void {
    if (activePath.has(companyId)) {
      const cycleStart = path.indexOf(companyId);

      if (cycleStart !== -1) {
        cycles.push([...path.slice(cycleStart), companyId]);
      }

      return;
    }

    if (visited.has(companyId)) {
      return;
    }

    visited.add(companyId);
    activePath.add(companyId);

    const children = graph.get(companyId) ?? [];

    for (const childId of children) {
      visit(childId, [...path, companyId]);
    }

    activePath.delete(companyId);
  }

  const companyIds = new Set<string>();

  for (const relationship of relationships) {
    companyIds.add(relationship.owner_company_id);
    companyIds.add(relationship.owned_company_id);
  }

  for (const companyId of companyIds) {
    visit(companyId, []);
  }

  return cycles;
}

/**
 * Validates relationships between companies, ownership records,
 * and source evidence.
 *
 * This function assumes individual records have already passed
 * their corresponding Zod schemas.
 */
export function validateDataset(
  companies: CompanyDataset,
  ownership: OwnershipDataset,
  sources: SourceDataset
): DatasetValidationResult {
  const issues: IntegrityIssue[] = [];

  const companyIds = companies.companies.map(
    (company) => company.id
  );

  const relationshipIds = ownership.relationships.map(
    (relationship) => relationship.id
  );

  const sourceIds = sources.sources.map(
    (source) => source.id
  );

  const companyIdSet = new Set(companyIds);
  const sourceIdSet = new Set(sourceIds);

  // 1. Check ID uniqueness.

  for (const id of findDuplicateIds(companyIds)) {
    issues.push({
      code: "DUPLICATE_COMPANY_ID",
      message: `Company ID "${id}" appears more than once.`
    });
  }

  for (const id of findDuplicateIds(relationshipIds)) {
    issues.push({
      code: "DUPLICATE_RELATIONSHIP_ID",
      message: `Relationship ID "${id}" appears more than once.`,
      record_id: id
    });
  }

  for (const id of findDuplicateIds(sourceIds)) {
    issues.push({
      code: "DUPLICATE_SOURCE_ID",
      message: `Source ID "${id}" appears more than once.`,
      record_id: id
    });
  }

  // 2. Check company references and relationship integrity.

  const seenRelationships = new Set<string>();

  for (const relationship of ownership.relationships) {
    const {
      id,
      owner_company_id,
      owned_company_id,
      source_ids,
      verification_status
    } = relationship;

    if (!companyIdSet.has(owner_company_id)) {
      issues.push({
        code: "UNKNOWN_OWNER_COMPANY",
        message: `Owner company "${owner_company_id}" does not exist.`,
        record_id: id
      });
    }

    if (!companyIdSet.has(owned_company_id)) {
      issues.push({
        code: "UNKNOWN_OWNED_COMPANY",
        message: `Owned company "${owned_company_id}" does not exist.`,
        record_id: id
      });
    }

    if (owner_company_id === owned_company_id) {
      issues.push({
        code: "SELF_OWNERSHIP",
        message: `Company "${owner_company_id}" cannot own itself.`,
        record_id: id
      });
    }

    // Use a directional key: A -> B differs from B -> A.
    const relationshipKey = `${owner_company_id}->${owned_company_id}`;

    if (seenRelationships.has(relationshipKey)) {
      issues.push({
        code: "DUPLICATE_OWNERSHIP_RELATIONSHIP",
        message: `Duplicate ownership relationship: ${relationshipKey}.`,
        record_id: id
      });
    }

    seenRelationships.add(relationshipKey);

    // 3. Check supporting source references.

    const linkedSourceStatuses: string[] = [];

    for (const sourceId of source_ids) {
      if (!sourceIdSet.has(sourceId)) {
        issues.push({
          code: "UNKNOWN_SOURCE_REFERENCE",
          message: `Source "${sourceId}" does not exist.`,
          record_id: id
        });

        continue;
      }

      const source = sources.sources.find(
        (item) => item.id === sourceId
      );

      if (source) {
        linkedSourceStatuses.push(source.verification_status);
      }
    }

    // A verified relationship must have only verified sources.
    if (
      verification_status === "verified" &&
      linkedSourceStatuses.some((status) => status !== "verified")
    ) {
      issues.push({
        code: "VERIFICATION_STATUS_MISMATCH",
        message:
          "A verified ownership relationship must reference only verified sources.",
        record_id: id
      });
    }
  }

  // 4. Check for ownership cycles.

  const cycles = findOwnershipCycles(ownership.relationships);

  for (const cycle of cycles) {
    issues.push({
      code: "OWNERSHIP_CYCLE",
      message: `Ownership cycle detected: ${cycle.join(" -> ")}.`
    });
  }

  return {
    valid: issues.length === 0,
    issues
  };
}
