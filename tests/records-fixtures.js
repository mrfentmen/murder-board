"use strict";

const assert = require("assert");
global.window = global;
require("../app/case-data.js");
require("../app/records-fixtures.js");
const MB = require("../app/app.js");

function normalize(text) {
  return String(text).toLowerCase().replace(/\s+/g, " ").trim();
}

for (const caseId of ["delgado-2019", "screens-2025"]) {
  const result = MB.buildRecordsFixture(caseId);
  const caseFile = MB.CASES.find((item) => item.case_id === caseId);
  const byId = new Map(caseFile.documents.map((doc) => [doc.id, doc.text]));

  assert.strictEqual(result.outside_lookup, false);
  assert.strictEqual(result.subject.label, "SOURCED");
  assert(result.collisions.length > 0, `${caseId} must show a same-name collision`);
  for (const item of result.items) {
    assert(["SOURCED", "UNVERIFIED"].includes(item.label));
    assert(item.source && item.source.quote, `${item.id} needs a fixture citation`);
    const sourceText = item.source.kind === "document"
      ? byId.get(item.source.doc_id)
      : item.source.kind === "fixture" ? item.source.text : undefined;
    assert(sourceText, `${item.id} cites a non-fixture source`);
    assert(normalize(sourceText).includes(normalize(item.source.quote)), `${item.id} quote is absent from fixture`);
  }
  for (const collision of result.collisions) {
    assert(collision.candidates.length > 1);
    assert(new Set(collision.candidates.map((candidate) => candidate.id)).size === collision.candidates.length,
      "same-name candidates must remain separate");
  }
  assert(result.requests.every((request) => request.label === "UNVERIFIED"));
}

assert.throws(() => MB.buildRecordsFixture("unknown-case"), /No fictional Records fixture/);
process.stdout.write("Records fixture acceptance passed for both fictional cases.\n");
