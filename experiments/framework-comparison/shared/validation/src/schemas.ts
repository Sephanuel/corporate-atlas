import { z } from "zod";

/**
 * Validates an ISO calendar date in YYYY-MM-DD format.
 */
const ISODateSchema = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}, {
  message: "Must be a valid ISO date (YYYY-MM-DD)."
});

/**
 * Shared verification status.
 */
export const VerificationStatusSchema = z.enum([
  "verified",
  "reported"
]);

/**
 * Company record schema.
 */
export const CompanySchema = z.strictObject({
  id: z.string().min(1),
  name: z.string().min(1),
  country: z.string().min(1),
  industry: z.string().min(1),
  description: z.string(),
  company_type: z.literal("private_limited"),
  status: z.literal("active"),
  verification_status: VerificationStatusSchema
});

/**
 * Ownership relationship schema.
 */
export const OwnershipRelationshipSchema = z.strictObject({
  id: z.string().min(1),
  owner_company_id: z.string().min(1),
  owned_company_id: z.string().min(1),
  ownership_percentage: z.number().min(0).max(100),
  relationship_type: z.literal("direct_ownership"),
  verification_status: VerificationStatusSchema,
  effective_date: ISODateSchema,
  source_ids: z.array(z.string().min(1)).min(1)
});

/**
 * Source evidence schema.
 */
export const SourceSchema = z.strictObject({
  id: z.string().min(1),
  title: z.string().min(1),
  publisher: z.string().min(1),
  source_type: z.enum([
    "fictional_corporate_document",
    "fictional_research_report"
  ]),
  publication_date: ISODateSchema,
  url: z.string().url().nullable(),
  description: z.string(),
  verification_status: VerificationStatusSchema
});

/**
 * Complete dataset schemas.
 */
export const CompanyDatasetSchema = z.strictObject({
  dataset_version: z.string().min(1),
  dataset_type: z.literal("fictional_test_data"),
  companies: z.array(CompanySchema)
});

export const OwnershipDatasetSchema = z.strictObject({
  dataset_version: z.string().min(1),
  relationships: z.array(OwnershipRelationshipSchema)
});

export const SourceDatasetSchema = z.strictObject({
  dataset_version: z.string().min(1),
  sources: z.array(SourceSchema)
});

/**
 * Inferred TypeScript types.
 */
export type Company = z.infer<typeof CompanySchema>;

export type OwnershipRelationship = z.infer<
  typeof OwnershipRelationshipSchema
>;

export type Source = z.infer<typeof SourceSchema>;

export type CompanyDataset = z.infer<typeof CompanyDatasetSchema>;

export type OwnershipDataset = z.infer<typeof OwnershipDatasetSchema>;

export type SourceDataset = z.infer<typeof SourceDatasetSchema>;
