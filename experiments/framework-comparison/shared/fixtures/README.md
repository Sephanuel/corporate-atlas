# Corporate Atlas — Prototype Test Fixtures

**Dataset version:** 1.0.0  
**Dataset type:** Fictional test data  
**Purpose:** Next.js and SvelteKit framework comparison

## 1. Purpose

This directory contains shared fictional corporate data used by both framework prototypes.

Both implementations must consume identical fixture files to ensure a fair comparison.

No information in this dataset represents actual companies or real ownership disclosures.

## 2. Dataset Files

| File | Description |
|---|---|
| `companies.json` | Five fictional company records |
| `ownership-relationships.json` | Three direct ownership relationships |
| `sources.json` | Three fictional source evidence records |

## 3. Company Records

The dataset contains five companies:

- Atlas Holdings Ltd.
- Atlas Energy Ltd.
- Atlas Foods Ltd.
- Atlas Digital Ltd.
- Meridian Technologies Ltd.

Meridian Technologies Ltd. is intentionally independent of the Atlas ownership structure.

## 4. Ownership Relationships

| Owner | Owned company | Ownership |
|---|---|---:|
| Atlas Holdings | Atlas Energy | 75% |
| Atlas Holdings | Atlas Foods | 60% |
| Atlas Holdings | Atlas Digital | 40% |

The relationships test majority and minority ownership scenarios.

The ownership percentage represents the disclosed fictional equity interest. It does not independently establish voting control or legal control.

## 5. Evidence Model

Each ownership relationship references one or more source records through `source_ids`.

Source records provide:

- Source identifier.
- Title.
- Publisher.
- Source type.
- Publication date.
- Source description.
- Verification status.

The dataset intentionally contains both verified and reported evidence statuses.

## 6. Data Integrity Rules

1. Every company ID must be unique.
2. Every relationship ID must be unique.
3. Every relationship must reference existing company IDs.
4. Every source ID referenced by a relationship must exist.
5. Ownership percentages must be numeric and between 0 and 100 inclusive.
6. Dates must use ISO 8601 calendar-date format (`YYYY-MM-DD`).
7. Missing source URLs must remain `null`, not fabricated.
8. Reported evidence must not be displayed as independently verified.
9. Independent companies must not be assigned invented ownership relationships.

## 7. Prototype Usage

Both framework implementations must:

- Read the same fixture files.
- Use the same company and relationship identifiers.
- Display equivalent information.
- Follow the same verification labels.
- Produce equivalent API response structures.

Do not create separate copies of the dataset for each framework.

## 8. Limitations

This dataset supports a small demonstration only.

It does not currently model:

- Indirect ownership.
- Multiple shareholders of one company.
- Voting rights.
- Historical ownership changes.
- Conflicting sources.
- Disputed relationships.
- Cross-border corporate structures.
- Business-group associations independent of ownership.

These concepts will be addressed in the broader Corporate Atlas data architecture.

## 9. Maintenance

When changing a fixture:

- Update all dependent references.
- Preserve identifier consistency.
- Update the dataset version when introducing structural changes.
- Test both framework implementations against the revised data.

---

**Corporate Atlas Engineering Principle:** Shared test data must be consistent, traceable, reproducible and independent of the framework being evaluated.
