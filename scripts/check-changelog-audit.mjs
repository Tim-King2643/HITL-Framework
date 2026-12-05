#!/usr/bin/env node
// Changelog audit — the automatic half of GR-043's "keep version history"
// requirement (see docs/wip/requirements_register.html and
// docs/wip/changelog-data.js). docs/wip/changelog-data.js is still a
// manually-written CHANGE_LOG entry (a human has to supply the "why"),
// but *forgetting* to write one is exactly the kind of thing CI should
// catch. This script fails the build when a commit range changes a
// tracked modeled-data value (a reportsTo edge, a WR rel/ceiling
// classification, a work-product catalog entry, activity/process CRUD, an activity's work elements, or an activity's RACI) without also adding a new entry to changelog-data.js.
//
// Usage:
//   node scripts/check-changelog-audit.mjs <baseRef> <headRef>
// Defaults to comparing HEAD~1..HEAD when no args are given, which is
// what a local pre-commit/pre-push hook wants. The GitHub Actions
// workflow (.github/workflows/changelog-audit.yml) passes explicit
// base/head shas.

import { execFileSync } from "node:child_process";

const CHANGELOG_FILE = "docs/wip/changelog-data.js";

// Each tracked file maps to a regex that matches a line *only* when it's
// part of the actual modeled-data entry we care about — not just any
// line in the file. Kept deliberately narrow so unrelated edits (CSS,
// copy, new UI features) never trip a false positive.
const TRACKED = [
  {
    file: "docs/hitl_dashboard_final.html",
    // Lines inside ROLE_TAXONOMY_BY_DOMAIN that set a reportsTo edge, e.g.
    //   { name: "HRBP Manager", tier: "Managerial", reportsTo: "Director of HR Ops" },
    pattern: /reportsTo\s*:\s*"/,
    label: "a reportsTo edge in ROLE_TAXONOMY_BY_DOMAIN",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // WR_DATA activity entries are each authored as one line, e.g.
    //   "7.2.1.1": { rel:"Judgment", ceiling:"Judgment", ... }
    // Matching on the activity-code key + a WR field is enough to catch
    // an edit to rel/ceiling without matching unrelated code that
    // happens to use the word "ceiling" elsewhere (e.g. ceilingFactors,
    // ceilingNote, CSS custom properties). Future State was retired
    // Sept 25, 2026 (GR-049, CL-003), so it is no longer tracked.
    pattern: /"\d+(?:\.\d+)+"\s*:\s*\{[^}]*\b(rel|ceiling)\s*:/,
    label: "a WR classification/ceiling value in WR_DATA",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // The sandbox keeps its own ROLE_TAXONOMY copy (Organizational Role
    // Taxonomy's PCF 7.0 catalog) — same field, same reason to track it as
    // the dashboard's copy above. Per the Content Promotion Policy's
    // master-data lane, this is the master table: it's edited first, then
    // published to docs/hitl_dashboard_final.html.
    pattern: /reportsTo\s*:\s*"/,
    label: "a reportsTo edge in the sandbox's ROLE_TAXONOMY",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // Work-Product Catalog entries (GR-050), one per line, e.g.
    //   { id:"WP-7-11", name:"Performance Review", system:"Lattice", ... },
    pattern: /\{\s*id:\s*"WP-/,
    label: "a Work-Product Catalog entry in WORK_PRODUCTS",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // Activity-level CRUD entries, one per line, e.g.
    //   "7.3.2.1": { create:["WP-7-11"], read:["WP-7-04"], ... },
    pattern: /"\d+(?:\.\d+)+"\s*:\s*\{\s*create\s*:/,
    label: "an activity's CRUD in ACTIVITY_CRUD",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // A process's stored CRUD in PCF7 (or its switch to crud:"derived"), e.g.
    //   { code:"7.5.4",crud:{"create":[...],...}, name:"Administer Payroll", ... }
    pattern: /code:"\d+(?:\.\d+)+",\s?crud:/,
    label: "a process's CRUD in PCF7",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // Work Element Reference Data (GR-058), one activity per line, e.g.
    //   "7.2.1.4": { control:"Verify", obj:{ ... }, na:{ ... } },
    pattern: /"\d+(?:\.\d+)+"\s*:\s*\{\s*control\s*:/,
    label: "an activity's work elements in WORK_ELEMENTS",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // Activity-level RACI (GR-060), one activity per line, e.g.
    //   "7.2.1.1": {"A": "HRBP Manager", "R": [...], "C": [...], "I": [...], "why": "..."},
    // Process RACI is computed from these (CL-020), so this is the only RACI to track.
    pattern: /"\d+(?:\.\d+)+"\s*:\s*\{\s*"A"\s*:/,
    label: "an activity's RACI in ACTIVITY_RACI",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // Governed Decision Point records (GR-042), one activity per line, e.g.
    //   "7.4.4": { esc:[["condition", "role", "with"]], "over": "...", "doc": "...", ... },
    pattern: /"\d+(?:\.\d+)+"\s*:\s*\{\s*esc\s*:/,
    label: "a decision point record in GDP_RECORDS",
  },
  {
    file: "docs/sandbox/pcf7.html",
    // Business rules (GR-050, CL-025), one rule per line, e.g.
    //   { id:"BR-07", group:"Consequence of Error", title:"Who takes the exceptions", status:"adopted", ... },
    pattern: /\{\s*id:\s*"BR-/,
    label: "a business rule in BUSINESS_RULES",
  },
];

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" });
}

function changedFiles(base, head) {
  return git(["diff", "--name-only", `${base}..${head}`])
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function trackedFieldChanged(file, pattern, base, head) {
  let diff;
  try {
    diff = git(["diff", "-U0", `${base}..${head}`, "--", file]);
  } catch {
    return false;
  }
  return diff
    .split("\n")
    .some((line) => (line.startsWith("+") || line.startsWith("-")) && !line.startsWith("+++") && !line.startsWith("---") && pattern.test(line));
}

function changelogGainedEntry(base, head) {
  let diff;
  try {
    diff = git(["diff", "-U0", `${base}..${head}`, "--", CHANGELOG_FILE]);
  } catch {
    return false;
  }
  // A real new entry adds an "id": "CL-..." line, not just a comment or
  // whitespace tweak.
  return diff.split("\n").some((line) => line.startsWith("+") && !line.startsWith("+++") && /"id"\s*:\s*"CL-/.test(line));
}

// Every entry must keep the old value, the new value, the reason, the
// evidence/source, the date, the decision owner and whether it was a
// correction, a decision or wording only (GiGi, Oct 9, 2026).
import { readFileSync } from "node:fs";
const REQUIRED = ["id", "date", "requestedBy", "changeType", "summary", "from", "to", "reason", "source"];
const CHANGE_TYPES = new Set(["correction", "decision", "wording"]);
function checkEntries() {
  let log;
  try {
    log = new Function(readFileSync(CHANGELOG_FILE, "utf8") + "; return CHANGE_LOG;")();
  } catch (e) {
    console.error(`changelog-audit: could not read ${CHANGELOG_FILE} (${e.message})`);
    return false;
  }
  const problems = [];
  log.forEach((e) => {
    REQUIRED.forEach((k) => { if (e[k] == null || String(e[k]).trim() === "") problems.push(`${e.id || "an entry"} has no ${k}`); });
    if (e.changeType && !CHANGE_TYPES.has(e.changeType)) problems.push(`${e.id} has changeType "${e.changeType}" (use correction, decision or wording)`);
  });
  if (problems.length) {
    console.error("changelog-audit: FAILED — incomplete change-log entries:");
    problems.forEach((p) => console.error("  - " + p));
    return false;
  }
  return true;
}

function main() {
  if (!checkEntries()) { process.exitCode = 1; return; }
  const [argBase, argHead] = process.argv.slice(2);
  const base = argBase || "HEAD~1";
  const head = argHead || "HEAD";

  // First push of a branch (or a shallow/zero "before" sha from GitHub
  // Actions) has nothing meaningful to diff against — skip rather than
  // false-fail.
  if (/^0+$/.test(base)) {
    console.log("changelog-audit: base is a zero sha (new branch/first push) — skipping.");
    return;
  }

  let files;
  try {
    files = changedFiles(base, head);
  } catch (e) {
    console.log(`changelog-audit: couldn't diff ${base}..${head} (${e.message.split("\n")[0]}) — skipping.`);
    return;
  }

  const flagged = TRACKED.filter(
    (t) => files.includes(t.file) && trackedFieldChanged(t.file, t.pattern, base, head)
  );

  if (flagged.length === 0) {
    console.log("changelog-audit: no tracked modeled-data values changed — OK.");
    return;
  }

  const changelogTouched = files.includes(CHANGELOG_FILE) && changelogGainedEntry(base, head);

  if (changelogTouched) {
    console.log(
      `changelog-audit: ${flagged.map((f) => f.label).join(", ")} changed, and ${CHANGELOG_FILE} gained a new CL- entry — OK.`
    );
    return;
  }

  console.error("changelog-audit: FAILED");
  console.error("");
  for (const f of flagged) {
    console.error(`  - ${f.file} changed ${f.label}`);
  }
  console.error(`  but ${CHANGELOG_FILE} has no new "CL-…" entry in this range (${base}..${head}).`);
  console.error("");
  console.error(
    "  Add an entry to CHANGE_LOG in docs/wip/changelog-data.js describing what changed, who"
  );
  console.error(
    "  requested it (Tim or GiGi), the source evidence, and how it was verified — then re-run."
  );
  process.exitCode = 1;
}

main();
