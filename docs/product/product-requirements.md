# Corporate Atlas — Product Requirements Document

| Field | Details |
|---|---|
| Product | Corporate Atlas |
| Document | Product Requirements Document |
| Version | 0.1 |
| Status | Initial baseline |
| Product scope | Global |
| Initial research market | India |
| Document owner | Project team |
| Last updated | December 2026 |

---

# 1. Executive Summary

Corporate Atlas is a global corporate ownership and business intelligence platform designed to make complex corporate structures, ownership relationships, business groups and financial information accessible, understandable and explorable.

The platform will consolidate corporate information from multiple sources into an interconnected research environment.

Users will be able to discover companies, investigate ownership structures, explore business relationships, examine financial information and understand how businesses connect across countries and industries.

Corporate Atlas will combine structured corporate datasets, interactive visualizations, source-backed research and context-aware intelligence capabilities.

The initial development and validation market will be India, with an architecture designed to support international expansion.

# 2. Product Vision

To build a globally accessible corporate intelligence platform that makes the business ecosystem more transparent, interconnected and understandable.

### Guiding Principle

**Build globally. Validate locally. Expand internationally.**

### Product Mission

- Make corporate information easier to discover.
- Connect fragmented corporate information.
- Improve transparency around ownership and business relationships.
- Provide traceable and reliable corporate research.
- Make complex corporate structures understandable to different audiences.

# 3. Problem Statement

Corporate information is distributed across company registries, financial disclosures, annual reports, regulatory filings, databases and other information sources.

Users frequently encounter the following difficulties:

1. Corporate information is fragmented across multiple platforms.
2. Ownership relationships are difficult to investigate.
3. Indirect ownership structures are difficult to understand.
4. Business group associations are not always clearly distinguished from legal ownership.
5. Historical changes in ownership are difficult to track.
6. Financial information is difficult to compare consistently.
7. Research requires navigating multiple independent sources.
8. Complex corporate structures are difficult to visualize.

Corporate Atlas aims to address these problems through a unified, evidence-driven corporate intelligence platform.

# 4. Target Users

## 4.1 Students and Academic Researchers

Requirements:
- Understand corporate structures.
- Explore companies and business groups.
- Access supporting sources.
- Obtain explanations of complex relationships.
- Use structured information for academic research.

## 4.2 Investors and Financial Analysts

Requirements:
- Examine corporate financial performance.
- Understand ownership and shareholder structures.
- Compare companies.
- Investigate business groups and subsidiaries.
- Analyze historical financial information.

## 4.3 Journalists and Investigative Researchers

Requirements:
- Investigate corporate relationships.
- Trace ownership connections.
- Inspect source evidence.
- Identify historical changes.
- Distinguish verified and unverified claims.

## 4.4 Entrepreneurs and Business Professionals

Requirements:
- Discover companies operating in particular industries.
- Understand business group structures.
- Identify potential competitors.
- Examine corporate relationships.
- Explore industry information.

## 4.5 General Public

Requirements:
- Search for companies.
- Understand who owns or controls businesses where disclosed.
- Explore company relationships.
- Access understandable explanations.

# 5. Product Scope

Corporate Atlas will initially focus on six major product modules.

## 5.1 Company Intelligence

A centralized company directory.

Planned capabilities:
- Company search.
- Company profiles.
- Legal and trading names.
- Registration identifiers.
- Country and jurisdiction.
- Industry classification.
- Registered status where available.
- Directors and officers where legally available.
- Related companies.
- Source references.

## 5.2 Ownership Intelligence

A system for representing and investigating corporate ownership.

Planned capabilities:
- Parent company identification.
- Direct subsidiaries.
- Indirect subsidiaries.
- Shareholder information.
- Ownership percentages where disclosed.
- Voting rights where disclosed.
- Historical ownership changes.
- Ownership-path exploration.
- Beneficial ownership information where lawfully available and sufficiently evidenced.

Ownership, control, and economic interest must be represented as distinct concepts where the evidence supports that distinction.

## 5.3 Business Group Directory

A directory of corporate groups and their associated businesses.

Planned capabilities:
- Business group profiles.
- Associated companies.
- Group structure visualization.
- Historical group associations.
- Relationship classification.

Business group membership must not automatically imply legal ownership.

## 5.4 Ownership Network Explorer

An interactive graph-based exploration system.

Planned capabilities:
- Parent and subsidiary visualization.
- Direct and indirect ownership paths.
- Multiple shareholders.
- Cross-border relationships.
- Relationship details.
- Graph expansion and filtering.
- Historical relationship exploration.

## 5.5 Financial Intelligence

A structured financial information module.

Planned capabilities:
- Revenue.
- Assets.
- Liabilities.
- Debt.
- Profitability.
- Financial statements.
- Fiscal-year comparisons.
- Currency-aware presentation.
- Historical financial trends.

Financial values must retain their original reporting currency, fiscal period, units and source.

## 5.6 Global Corporate Map

An international corporate relationship system.

Planned capabilities:
- Country and jurisdiction coverage.
- Cross-border company relationships.
- International company identifiers.
- Jurisdiction-specific data integrations.
- International corporate network exploration.

# 6. User Experience Requirements

## 6.1 Adaptive-Manual Experience

Corporate Atlas shall combine automatic contextual adaptation with explicit user controls.

Requirements:
- Support beginner, intermediate and advanced explanation levels.
- Adapt presentation based on relevant user preferences and research context.
- Allow users to override automatic adaptations.
- Provide optional customization.
- Preserve factual consistency across different experience levels.
- Support persistent preferences for registered users.

## 6.2 Hybrid Navigation

The navigation system shall combine:

- Conventional navigation menus.
- Global search.
- Keyboard-accessible command palette.
- Breadcrumbs.
- Recently viewed records.
- Contextual navigation.
- Quick actions.

Users should be able to navigate between companies, groups, ownership networks and financial records without repeatedly returning to the homepage.

## 6.3 Intelligence Assistant

The platform shall provide two assistant experiences.

### Global Assistant

Accessible throughout the application.

It should:
- Understand the current page context.
- Answer corporate research questions.
- Explain company relationships.
- Provide relevant navigation shortcuts.
- Reference supporting records and sources.

### Dedicated Research Workspace

A separate environment for more substantial investigations.

Planned capabilities:
- Natural-language queries.
- Multi-step research.
- Company comparisons.
- Ownership investigations.
- Financial analysis.
- Saved investigations.
- Research history.
- Evidence-linked results.

All factual responses must be grounded in accessible records. The assistant must identify missing, conflicting or uncertain information.

# 7. Functional Requirements

Requirements use unique identifiers for future development and testing.

| ID | Requirement | Priority |
|---|---|---|
| CA-FR-001 | Users can search companies. | P0 |
| CA-FR-002 | Users can view company profiles. | P0 |
| CA-FR-003 | Users can inspect source evidence. | P0 |
| CA-FR-004 | Users can view direct ownership relationships. | P0 |
| CA-FR-005 | Users can explore business groups. | P1 |
| CA-FR-006 | Users can navigate between related entities. | P0 |
| CA-FR-007 | Users can view historical ownership records. | P1 |
| CA-FR-008 | Users can visualize ownership networks. | P1 |
| CA-FR-009 | Users can compare financial information. | P1 |
| CA-FR-010 | Registered users can save companies. | P1 |
| CA-FR-011 | Users can configure experience preferences. | P1 |
| CA-FR-012 | Users can access the global assistant. | P2 |
| CA-FR-013 | Users can create research investigations. | P2 |
| CA-FR-014 | Users can explore cross-border relationships. | P2 |

Priority definitions:

- P0: Required for the initial MVP.
- P1: Important subsequent functionality.
- P2: Advanced or later-stage functionality.

# 8. Non-Functional Requirements

## Performance

- Search suggestions should target a response time below 300 ms under defined test conditions.
- Common API responses should target below 500 ms.
- Cached navigation should target completion below one second.
- Large graphs should load progressively.
- Performance must be measured under realistic network and device conditions.

## Security

- Secure authentication and authorization.
- Least-privilege database access.
- Protection against common web vulnerabilities.
- Secure secret management.
- Encrypted network connections.
- Audit history for privileged data modifications.
- Independent backups and recovery procedures.

## Reliability

- Preserve historical data.
- Validate imported information.
- Record data provenance.
- Monitor application failures.
- Test backup restoration.

## Accessibility

- Keyboard navigation.
- Appropriate contrast.
- Screen-reader-friendly controls.
- Responsive interfaces.
- Accessible graph alternatives where possible.

## Scalability

- Support additional jurisdictions.
- Support multiple ownership relationships.
- Support historical records.
- Avoid dependence on a single data provider.
- Maintain data portability.

# 9. Data Quality and Verification Policy

Corporate Atlas must distinguish:

- Verified: Supported by sufficient authoritative evidence and reviewed according to the verification policy.
- Reported: Published by a source but not independently verified.
- Estimated: Derived through a documented estimation method.
- Unverified: Insufficient evidence for a stronger classification.
- Disputed: Conflicting evidence or an unresolved challenge exists.

Each ownership relationship should support:

- Source reference.
- Source publication date.
- Effective date, where known.
- Ownership percentage, where disclosed.
- Relationship type.
- Verification status.
- Last checked date.
- Historical validity.

Records must not silently overwrite historical information.

# 10. Security and Privacy Requirements

Security shall be incorporated throughout the development lifecycle.

Core requirements:
- Role-based access control.
- Multifactor authentication for privileged users.
- Secure password handling.
- Database access restrictions.
- Input validation.
- API rate limiting.
- Protection against common application attacks.
- Secure file handling.
- Audit logging.
- Backup and recovery procedures.
- Responsible handling of personal information.

Personal information must only be collected and published where lawful, necessary and appropriately sourced.

# 11. Technical and Infrastructure Constraints

The project shall follow a free-first development strategy.

Technology selection must prioritize:
- Open-source software.
- Free development infrastructure where practical.
- Low operational complexity.
- Maintainability.
- Security.
- Data portability.
- International scalability.

The final technology stack remains subject to architecture evaluation.

# 12. MVP Definition

The initial Minimum Viable Product should demonstrate a working corporate research workflow.

### Initial data scope

Development targets:
- 20–30 Indian companies.
- 5–10 business groups.
- 30–50 source-verified relationships.
- 2–3 countries represented in test data.

These are development targets, not claims of dataset completeness.

### MVP capabilities

1. Company search.
2. Company profiles.
3. Business group profiles.
4. Basic direct ownership relationships.
5. Source and evidence inspection.
6. Contextual navigation.
7. Initial ownership visualization.
8. Basic responsive interface.

### Initial vertical slice

A user should be able to:

1. Search for Tata Sons.
2. Open its company profile.
3. Explore relevant subsidiaries and associated companies.
4. Inspect available ownership relationships.
5. Open supporting evidence for a relationship.
6. Navigate to a related company's profile.

This workflow will be our first end-to-end product milestone.

# 13. Out of Scope for the Initial MVP

The following will not be mandatory for the first MVP:

- Complete global corporate coverage.
- Real-time global financial feeds.
- Advanced predictive investment models.
- Automated beneficial ownership inference.
- Fully autonomous research agents.
- Large-scale public API access.
- Complex enterprise administration.
- Paid subscription infrastructure.

These may be considered after the core product is validated.

# 14. Success Criteria

The initial MVP will be considered successful when:

1. Users can search and open supported company records.
2. Corporate relationships can be navigated.
3. Ownership records link to supporting evidence.
4. Relationship classifications are clearly represented.
5. The interface works on desktop and mobile.
6. The initial dataset meets its documented quality criteria.
7. Security and data validation controls are implemented.
8. The initial end-to-end research workflow works reliably.

# 15. Development Roadmap

| Phase | Focus |
|---|---|
| 1 | Product and architecture foundation |
| 2 | Database and initial data collection |
| 3 | Company directory and search |
| 4 | Ownership intelligence and graph explorer |
| 5 | Financial intelligence |
| 6 | Personalization and assistant |
| 7 | International expansion |

Phases may overlap as the product evolves.

# 16. Open Decisions

The following decisions require further investigation and formal approval:

- Final application framework.
- Database hosting provider.
- Authentication implementation.
- Graph visualization library.
- Search infrastructure.
- Data-source licensing and redistribution conditions.
- Assistant model and retrieval architecture.
- Initial company dataset selection.
- Project license.

# 17. Product Direction

Corporate Atlas will evolve through evidence-driven development.

The initial objective is not to collect the largest possible number of company records. It is to establish a reliable system for connecting, validating and exploring corporate information.

The platform should prioritize trustworthy information, intuitive exploration, useful analysis and sustainable architecture.

---

**Corporate Atlas — Understanding the connections behind the global business ecosystem.**
