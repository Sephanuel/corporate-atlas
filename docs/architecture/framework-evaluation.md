# Corporate Atlas — Framework Evaluation Plan

**Document ID:** CA-ARCH-001  
**Version:** 0.1  
**Status:** Proposed  
**Decision:** Pending prototype evaluation  
**Framework candidates:** Next.js and SvelteKit

---

## 1. Purpose

This document defines a controlled technical evaluation of Next.js and SvelteKit for Corporate Atlas.

The objective is to select a framework that supports the platform's long-term requirements while balancing maintainability, development efficiency, performance, scalability, ecosystem maturity and learning opportunities.

Neither framework is considered approved for production at this stage.

## 2. Evaluation Principles

The experiment must follow these principles:

- Both frameworks must implement equivalent functionality.
- Both prototypes must use identical sample data.
- Both must use equivalent dependencies wherever practical.
- Performance must be measured under comparable conditions.
- Development time and implementation complexity must be recorded.
- Results must be reproducible.
- No framework should receive an advantage through additional features or reduced requirements.

## 3. Framework Candidates

### Candidate A: Next.js

- React-based application framework.
- TypeScript.
- App Router.
- Server Components and Client Components.
- Route Handlers for server-side API functionality.

### Candidate B: SvelteKit

- Svelte-based application framework.
- TypeScript.
- File-system routing.
- Server-side load functions.
- Server routes and form actions.

## 4. Prototype Scope

Both prototypes must implement the following features.

### Feature 1 — Company Search

- Search companies by name.
- Display matching results.
- Support a basic empty state.
- Open a selected company profile.

### Feature 2 — Company Profile

Display:

- Company name.
- Company identifier.
- Country of registration.
- Industry.
- Company description.
- Basic ownership information.

### Feature 3 — Ownership Relationships

Display:

- Parent or holding company, when supported by the sample data.
- Subsidiaries.
- Ownership percentages where available.
- Relationship type.
- Evidence status.

### Feature 4 — Ownership Graph

- Render a small interactive ownership graph.
- Display company nodes and ownership relationships.
- Allow basic node selection.
- Display relationship details.
- Support basic zoom and navigation.

### Feature 5 — Server-side API

- Implement a company search endpoint.
- Implement a company profile endpoint.
- Implement an ownership relationships endpoint.
- Validate incoming parameters.
- Return consistent JSON responses.

## 5. Shared Technical Conditions

| Component | Evaluation standard |
|---|---|
| Language | TypeScript |
| Styling | Tailwind CSS |
| Validation | Zod |
| Graph library | Cytoscape.js |
| Data | Identical static JSON fixtures |
| Browser testing | Playwright |
| Version control | Git |
| Package manager | npm |
| Node.js | Same supported LTS version |

Use equivalent dependency versions wherever possible and record any unavoidable differences.

No production database or paid infrastructure is required for this experiment.

## 6. Prototype Organization

Proposed repository structure:

```text
corporate-atlas/
├── docs/
│   └── architecture/
│       └── framework-evaluation.md
│
└── experiments/
    └── framework-comparison/
        ├── shared/
        │   └── fixtures/
        │
        ├── nextjs/
        │
        ├── sveltekit/
        │
        └── results/
            └── evaluation-report.md
```

The prototypes must remain isolated from the future production application.

## 7. Evaluation Criteria

Each criterion receives a score from 1 to 5.

| Criterion | Weight |
|---|---:|
| Maintainability | 20% |
| Development efficiency | 15% |
| Performance | 15% |
| Scalability and architecture | 15% |
| Ecosystem and integrations | 10% |
| Security implementation | 10% |
| Learning and developer growth | 10% |
| Deployment flexibility | 5% |
| **Total** | **100%** |

Scoring guide:

- 1 — Poor
- 2 — Below expectations
- 3 — Acceptable
- 4 — Strong
- 5 — Excellent

Weighted score = sum of (criterion score × criterion weight).

Scores must be supported by observations, implementation evidence or measurements rather than assumptions.

## 8. Performance Measurements

Record the following for both prototypes:

- Initial page load.
- Time to usable company search.
- API response latency.
- JavaScript bundle size.
- Graph rendering time.
- Graph interaction responsiveness.
- Browser memory usage where practical.

Run tests using the same machine, browser, sample data and network conditions.

Perform multiple runs and report median results. Clearly distinguish development-server measurements from production-build measurements.

These are comparative measurements, not production performance guarantees.

## 9. Development Measurements

Record:

- Initial setup time.
- Time required for each feature.
- Number of implementation steps.
- Complexity of server/client separation.
- Amount of framework-specific code.
- Testing effort.
- Documentation and debugging effort.

Do not treat lines of code as a standalone measure of maintainability.

## 10. Security Evaluation

Assess both implementations for:

- Server-side authorization boundaries.
- Input validation.
- Safe handling of user-provided search terms.
- Exposure of environment variables.
- Secure API error handling.
- Dependency vulnerabilities.
- Protection of sensitive server-side logic.

The prototype is not a security certification or a production-ready security audit.

## 11. Out of Scope

The following are excluded from this experiment:

- Production authentication.
- Real corporate data ingestion.
- Production database integration.
- AI research assistant.
- Financial intelligence.
- Multi-user collaboration.
- Production deployment.
- Advanced graph analytics.

These features will be considered during later architecture development.

## 12. Final Decision Requirements

The evaluation report must include:

1. Overview of both implementations.
2. Setup and development experience.
3. Performance measurements.
4. Maintainability assessment.
5. Security observations.
6. Ecosystem and integration assessment.
7. Weighted comparison.
8. Limitations of the experiment.
9. Final recommendation.
10. Decision rationale and approval status.

The selected framework will be recorded in the approved system architecture document.

## 13. Current Decision Status

**Status: Pending**

Next action: Implement equivalent Next.js and SvelteKit prototypes, test both, document results and make a framework selection.

---

**Corporate Atlas Engineering Principle:** Technology decisions must be supported by product requirements, measurable evidence and maintainable engineering practices.
