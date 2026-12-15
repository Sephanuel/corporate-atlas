import test from "node:test";
import assert from "node:assert/strict";

import {
  searchCompanies,
  getCompanyById,
  getCompanyOwnership,
  getRelationshipSources,
  getCompanyProfile,
} from "../src/lib/data/companies";

test("searchCompanies finds a company by name", () => {
  const results = searchCompanies("Atlas Holdings");

  assert.equal(results.length, 1);
  assert.equal(results[0].id, "COMP-001");
});

test("searchCompanies finds companies by industry", () => {
  const results = searchCompanies("Technology");

  assert.equal(results.length, 2);
});

test("searchCompanies is case-insensitive", () => {
  const results = searchCompanies("atlas energy");

  assert.equal(results.length, 1);
  assert.equal(results[0].id, "COMP-002");
});

test("searchCompanies returns no results for an empty query", () => {
  assert.deepEqual(searchCompanies(""), []);
});

test("getCompanyById retrieves an existing company", () => {
  const company = getCompanyById("COMP-001");

  assert.equal(company?.name, "Atlas Holdings Ltd.");
});

test("getCompanyById returns undefined for an unknown ID", () => {
  assert.equal(getCompanyById("COMP-999"), undefined);
});

test("getCompanyOwnership returns outgoing relationships", () => {
  const ownership = getCompanyOwnership("COMP-001");

  assert.equal(ownership.outgoing.length, 3);
  assert.equal(ownership.incoming.length, 0);
});

test("getCompanyOwnership returns incoming relationships", () => {
  const ownership = getCompanyOwnership("COMP-002");

  assert.equal(ownership.incoming.length, 1);
  assert.equal(ownership.outgoing.length, 0);
});

test("getRelationshipSources retrieves supporting evidence", () => {
  const ownership = getCompanyOwnership("COMP-001");
  const sources = getRelationshipSources(ownership.outgoing[0]);

  assert.equal(sources.length, 1);
  assert.equal(sources[0].id, "SRC-001");
});

test("getCompanyProfile assembles company and ownership information", () => {
  const profile = getCompanyProfile("COMP-001");

  assert.ok(profile);
  assert.equal(profile.company.name, "Atlas Holdings Ltd.");
  assert.equal(profile.ownership.outgoing.length, 3);
});

test("getCompanyProfile returns undefined for an unknown company", () => {
  assert.equal(getCompanyProfile("COMP-999"), undefined);
});

test("reported ownership status is preserved", () => {
  const profile = getCompanyProfile("COMP-001");

  const digitalRelationship = profile?.ownership.outgoing.find(
    (item) => item.company?.id === "COMP-004",
  );

  assert.equal(
    digitalRelationship?.relationship.verification_status,
    "reported",
  );
});