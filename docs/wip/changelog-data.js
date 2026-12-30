// Single, shared change log for every modeled data value corrected on Tim's
// or GiGi's direction — reportsTo edges, WR classification/ceiling values,
// or any other modeled figure, in one place rather than duplicated across
// files. docs/wip/production_changelog.html renders this whole array as
// the Production Changelog page; docs/sandbox/pcf7.html reads it live to
// decide whether an activity's ceiling info box needs a Change History
// link, and to build that link's target (production_changelog.html?q=<id>).
//
// This is a single manually-appended source of truth, not an automatic
// diff/audit pipeline: whoever makes the data edit (Tim or Claude, on
// Tim's or GiGi's direction) adds exactly one entry here, in this one
// file, and every page that needs to show it — the changelog itself, the
// ceiling info box's link — derives from this array at render time rather
// than each keeping its own separate copy. A true automatic-capture
// pipeline (a CI diff step that detects a changed modeled value on push
// and appends here without a human writing the entry) is a further step,
// not yet built — flagged separately, since it would need a real "why"
// for each change, which isn't something a diff alone can produce.
//
// changeType (GiGi, Oct 9, 2026) says why the value changed:
//   "correction" - evidence showed the original value was wrong;
//   "decision"   - a governed decision changed it on purpose (a model change,
//                  a resolved open question, a method set by Tim and GiGi);
//   "wording"    - the text changed, the value did not.
// An organization's ceiling override is not logged here: overrides belong to
// that organization and carry their own record and review history (GR-054).
//
// Every entry keeps the old value (from), the new value (to), the reason, the
// evidence or source, the date and the decision owner (requestedBy), and CI
// fails if any of them is missing (scripts/check-changelog-audit.mjs).
//
// Fields: id, date, requestedBy (the decision owner: "Tim" | "GiGi" | "Tim + GiGi"), changeType, kind (a short slug for
// the modeled-value type — "reportsTo", "wr-ceiling", "wr-current",
// "wr-consequence", "wr-model", "crud", etc.), target (whichever keys locate the
// value: domain + activity for WR fields, domain + role for org-taxonomy
// fields), summary, from, to, files touched, source (what raised it),
// reason (what evidence drove it), verified (how it was checked).

const CHANGE_LOG = [
  {
    "id": "CL-001",
    "date": "2026-09-23",
    "requestedBy": "GiGi",
    "kind": "reportsTo",
    "changeType": "correction",
    "target": { "domain": "7.0", "role": "HRBP Manager" },
    "summary": "HRBP Manager reportsTo corrected from VP People & Culture to Director of HR Ops.",
    "from": "VP People & Culture",
    "to": "Director of HR Ops",
    "files": ["docs/hitl_dashboard_final.html"],
    "source": "reportsTo self-consistency check — see docs/wip/wr_progression_methodology_spec.html “Proven So Far,” confirmed by GiGi directly rather than run through a voted WIP item",
    "reason": "VP People & Culture never appears as C or I across HRBP Manager's 11 owned (Accountable) L3 processes; Director of HR Ops appears 6 times with no other candidate close behind.",
    "verified": "computeSpanOfControl / getRoleTaxonomy re-run clean for PCF 7.0 (no orphans or cycles); requirements register GR-035/GR-040 updated to Implemented."
  },
  {
    "id": "CL-002",
    "date": "2026-09-20",
    "requestedBy": "Tim",
    "kind": "wr-ceiling",
    "changeType": "decision",
    "target": { "domain": "7.0", "activity": "7.2.1.1" },
    "summary": "7.2.1.1's Progression Ceiling resolved from Open/undecided to Judgment, permanently.",
    "from": "Open / undecided",
    "to": "Judgment",
    "files": ["docs/sandbox/pcf7.html"],
    "source": "This item's individual walkthrough against Working_Relationship_Progression_Methodology.docx had deliberately left the ceiling open/undecided",
    "reason": "A standing strategic/budget-authority duty — the same logic as the rest of 7.1.1's strategy-formation work — holds this ceiling permanently regardless of technical capability. WRPM Table 4 updated to match.",
    "verified": "Ceiling info box on 7.2.1.1 shows the locked note and links to this entry."
  },
  {
    "id": "CL-003",
    "date": "2026-09-25",
    "requestedBy": "Tim",
    "kind": "wr-model",
    "changeType": "decision",
    "target": {
      "domain": "7.0"
    },
    "summary": "Future State retired from the working-relationship model: the future field removed from all 118 WR_DATA entries. Each activity now carries Current State and Progression Ceiling only.",
    "from": "Current State, Future State, Progression Ceiling",
    "to": "Current State, Progression Ceiling",
    "files": [
      "docs/sandbox/pcf7.html",
      "scripts/check-changelog-audit.mjs"
    ],
    "source": "Tim, Sept 25, 2026: “We are not using ‘Future State’.” Requirement GR-049 in docs/wip/requirements_register.html.",
    "reason": "No sandbox view displayed Future State, and in 117 of 118 activities it equaled the Progression Ceiling. The one exception, 7.2.1.3 (Future State Oversight, ceiling Agent-delegation), keeps its ceiling; the governance choice to hold it at Oversight is already carried by its ceiling factors (governance, technical) and ceiling note. Whether its ceiling should drop to Oversight is open for Tim and GiGi.",
    "verified": "Every activity's Current State and Progression Ceiling compared before and after: all 118 unchanged. Sandbox views render with no errors. The CI audit now tracks rel and ceiling only."
  },
  {
    "id": "CL-004",
    "date": "2026-09-25",
    "requestedBy": "Tim",
    "kind": "wr-ceiling",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activity": "7.2.1.3"
    },
    "summary": "7.2.1.3 (Approve job requisition) Progression Ceiling lowered from Agent-delegation to Oversight, so the activity is now at its ceiling.",
    "from": "Agent-delegation",
    "to": "Oversight",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Sept 25, 2026, settling the open question left by the Future State cleanup (GR-049, CL-003): the retired Future State had held this activity at Oversight while its ceiling said Agent-delegation.",
    "reason": "Consequence of Error is High: this is the budget-commitment gate, and reversing an approved-then-wrong hire is a real financial and organizational cost. Human sign-off stays as a governance choice, so the ceiling is Oversight. Ceiling factors narrowed to Governance / Sign-off Choice (Technical Readiness Gap removed, since technology is no longer what sets the limit).",
    "verified": "Sandbox views render with no errors; 7.2.1.3's ceiling info box shows the new note and links to this entry."
  },
  {
    "id": "CL-005",
    "date": "2026-09-25",
    "requestedBy": "Tim",
    "kind": "crud",
    "changeType": "correction",
    "target": {
      "domain": "7.0"
    },
    "summary": "Work-product CRUD corrected from the catalog review: two merges, one rename, one system of record per work product, and one creating process per work product. 39 work products become 37.",
    "from": "Candidate Profile and Applicant Record; HR Report and HR Analytics Report; T&A Record; Job Posting (iCIMS / LinkedIn Recruiter); Offer Letter (iCIMS / DocuSign); Payroll Record created in 7.5.1 and 7.5.4; HR Analytics Report created in 7.7.7 and 7.7.8",
    "to": "Applicant Record (created 7.2.5; updated 7.2.2, 7.2.3, 7.2.4, 7.2.5); HR Analytics Report (Visier; created 7.7.8; updated 7.7.1); Time and Attendance Record; Job Posting (iCIMS); Offer Letter (iCIMS); Payroll Record created in 7.5.4, updated in 7.5.1; 7.7.7 no longer creates a report",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim's answers, Sept 25, 2026, to the five review questions in docs/wip/work_product_catalog.html (item A1 of the Work Product spec).",
    "reason": "Applicant Record's creator follows activity 7.2.5.2 “Create applicant record.” Payroll Record's creator is 7.5.4 Administer Payroll; 7.5.1 feeds reward payouts through 7.5.1.5. HR Analytics Report is produced by 7.7.8.2 and 7.7.8.3; none of 7.7.7's activities produces a report. LinkedIn Recruiter and DocuSign are channels, not systems of record.",
    "verified": "Recount after the change: 113 CRUD entries, 37 work products, none with more than one creating process. Sandbox views render with no errors. Every Current State and Progression Ceiling unchanged."
  },
  {
    "id": "CL-006",
    "date": "2026-09-26",
    "requestedBy": "Tim",
    "kind": "crud",
    "changeType": "correction",
    "target": {
      "domain": "7.0",
      "activity": "7.2.1.2"
    },
    "summary": "Requisition Record's creator moved from 7.1.2 to 7.2.1: the requisition is opened in 7.2.1.2 Open job requisitions.",
    "from": "Created in 7.1.2 Develop and implement workforce planning, policies, and strategies",
    "to": "Created in 7.2.1 Manage employee requisitions (activity 7.2.1.2)",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Sept 26, 2026, reviewing the HRBP Manager activity-level CRUD draft (docs/wip/activity_crud_hrbp_manager.html).",
    "reason": "None of 7.1.2's sixteen activities opens a requisition; they plan the workforce, programs and policies. 7.2.1.2 is where the requisition record is opened in iCIMS. 7.1.2 keeps its read of the Workforce Plan and now creates nothing.",
    "verified": "Recount: Requisition Record has one creating process (7.2.1); still 37 work products with none created in more than one process. Sandbox views render with no errors; every Current State and Progression Ceiling unchanged."
  },
  {
    "id": "CL-007",
    "date": "2026-09-26",
    "requestedBy": "Tim",
    "kind": "crud",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "role": "HRBP Manager"
    },
    "summary": "Activity-level CRUD confirmed and stored for the HRBP Manager's 11 Accountable processes; those processes' CRUD is now derived from their activities. The Work-Product Catalog moved into the sandbox as master data, with two new work products.",
    "from": "Process-level CRUD stored for all 37 processes; catalog held only as a WIP draft",
    "to": "ACTIVITY_CRUD for 23 activities (7.2.1, 7.3.2, 7.4.1-7.4.4, 7.6.1-7.6.3, 7.8.1, 7.8.3), process CRUD derived for those 11; WORK_PRODUCTS (39 entries, WP-7-38 Staffing Plan and WP-7-39 Performance Program new)",
    "files": [
      "docs/sandbox/pcf7.html",
      "scripts/check-changelog-audit.mjs"
    ],
    "source": "Tim's answers, Sept 26, 2026, to the five questions in docs/wip/activity_crud_hrbp_manager.html.",
    "reason": "Tim set the method: each activity's CRUD is reasoned from the activity, not inherited from its process, and a finished process's CRUD is derived from its activities, process by process. Decisions: 7.6.2's update of the ER Case Record dropped (no activity supports it); all 10 new links accepted; offboarding creates the Separation Record and retirement updates it; an update implies a read; outputs the catalog lacks are added when identified.",
    "verified": "Derived CRUD recomputed for all 11 processes; every activity's links match the reviewed draft. Sandbox views render with no errors; every Current State and Progression Ceiling unchanged. The changelog check now also tracks WORK_PRODUCTS, ACTIVITY_CRUD and process CRUD lines."
  },
  {
    "id": "CL-008",
    "date": "2026-09-26",
    "requestedBy": "Tim",
    "kind": "crud",
    "changeType": "decision",
    "target": {
      "domain": "7.0"
    },
    "summary": "Every system of record renamed from a vendor to a generic category of system, in the Work-Product Catalog and in all stored process CRUD.",
    "from": "Vendor names, e.g. Workday HCM, iCIMS, Lattice, Visier, ADP Workforce Now",
    "to": "Generic categories, e.g. Core HR System (HCM), Applicant Tracking System, Performance Management System, People Analytics Platform, Payroll System",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Sept 26, 2026: “Shouldn't the systems be generic since we don't know what systems since the framework isn't based on a specific organization?”",
    "reason": "The framework describes a generic organization, so vendor names implied a technology stack nobody chose. The category (applicant tracking, payroll, and so on) carries what matters: the kind of system holding the authoritative record. Mapping: Workday HCM → Core HR System (HCM); iCIMS → Applicant Tracking System; HireRight → Background Screening Service; Lattice → Performance Management System; Cornerstone OnDemand → Learning Management System; Workday Skills Cloud → Skills Management System; UKG HR Service Delivery → HR Case Management System; NAVEX EthicsPoint → Ethics & Grievance Case System; CobbleStone CLM → Contract Management System; XpertHR → Regulatory Research Service; beqom → Compensation Management System; ADP Workforce Now → Payroll System; Businessolver → Benefits Administration System; Lyra Health → Employee Assistance Provider; UKG Pro Workforce Management → Time & Attendance System; Visier → People Analytics Platform; Qualtrics EmployeeXM → Employee Survey Platform; Equus Software → Global Mobility System; Okta → Identity & Access Management; Staffbase → Employee Communications Platform. Changelog entries before this one keep the vendor names that were in the data at the time.",
    "verified": "No vendor name remains in the sandbox's catalog or CRUD; 39 catalog entries and 68 CRUD strings renamed. Sandbox views render with no errors; every Current State and Progression Ceiling unchanged."
  },
  {
    "id": "CL-009",
    "date": "2026-09-26",
    "requestedBy": "Tim",
    "kind": "wr-current",
    "changeType": "decision",
    "target": {
      "domain": "7.0"
    },
    "summary": "Reference Model reset: every activity's Current State set to the Human-only baseline. The Progression Ceiling states how far AI may take each activity, and an organization's assessment supplies its own Current State.",
    "from": "Modeled typical practice: Augmentation 36, Judgment 28, Automation 25, Agent-delegation 22, Oversight 7. Per activity: 7.1.1.1 Judgment; 7.1.1.2 Judgment; 7.1.1.3 Judgment; 7.1.1.4 Judgment; 7.1.1.5 Oversight; 7.1.1.6 Judgment; 7.1.1.7 Augmentation; 7.1.1.8 Judgment; 7.1.1.9 Augmentation; 7.1.1.10 Judgment; 7.1.2.1 Judgment; 7.1.2.2 Judgment; 7.1.2.3 Judgment; 7.1.2.4 Augmentation; 7.1.2.5 Augmentation; 7.1.2.6 Agent-delegation; 7.1.2.7 Augmentation; 7.1.2.8 Augmentation; 7.1.2.9 Augmentation; 7.1.2.10 Augmentation; 7.1.2.11 Agent-delegation; 7.1.2.12 Augmentation; 7.1.2.13 Augmentation; 7.1.2.14 Agent-delegation; 7.1.2.15 Agent-delegation; 7.1.2.16 Augmentation; 7.1.3.1 Agent-delegation; 7.1.3.2 Agent-delegation; 7.1.3.3 Augmentation; 7.1.3.4 Judgment; 7.1.4 Judgment; 7.2.1.1 Judgment; 7.2.1.2 Automation; 7.2.1.3 Oversight; 7.2.1.4 Automation; 7.2.1.5 Automation; 7.2.1.6 Automation; 7.2.1.7 Automation; 7.2.2.1 Augmentation; 7.2.2.2 Augmentation; 7.2.2.3 Agent-delegation; 7.2.2.4 Augmentation; 7.2.2.5 Agent-delegation; 7.2.2.6 Agent-delegation; 7.2.3.1 Judgment; 7.2.3.2 Judgment; 7.2.3.3 Agent-delegation; 7.2.3.4 Judgment; 7.2.4.1 Agent-delegation; 7.2.4.2 Judgment; 7.2.4.3 Oversight; 7.2.5.1 Automation; 7.2.5.2 Automation; 7.2.5.3 Automation; 7.2.5.4 Automation; 7.3.1.1 Augmentation; 7.3.1.2 Agent-delegation; 7.3.1.3 Augmentation; 7.3.2.1 Judgment; 7.3.2.2 Judgment; 7.3.2.3 Augmentation; 7.3.2.4 Agent-delegation; 7.3.3.1 Augmentation; 7.3.3.2 Judgment; 7.3.3.3 Agent-delegation; 7.3.3.4 Judgment; 7.3.4.1 Augmentation; 7.3.4.2 Agent-delegation; 7.3.4.3 Agent-delegation; 7.3.4.4 Augmentation; 7.3.4.5 Augmentation; 7.3.4.6 Automation; 7.3.4.7 Agent-delegation; 7.4.1 Judgment; 7.4.2 Judgment; 7.4.3 Judgment; 7.4.4 Judgment; 7.4.5 Agent-delegation; 7.5.1.1 Judgment; 7.5.1.2 Augmentation; 7.5.1.3 Augmentation; 7.5.1.4 Augmentation; 7.5.1.5 Automation; 7.5.1.6 Automation; 7.5.1.7 Augmentation; 7.5.1.8 Augmentation; 7.5.1.9 Augmentation; 7.5.2.1 Automation; 7.5.2.2 Automation; 7.5.2.3 Automation; 7.5.2.4 Automation; 7.5.3.1 Oversight; 7.5.3.2 Augmentation; 7.5.4 Automation; 7.5.5 Agent-delegation; 7.6.1 Judgment; 7.6.2.1 Automation; 7.6.2.2 Automation; 7.6.2.3 Automation; 7.6.2.4 Augmentation; 7.6.3.1 Oversight; 7.7.1 Agent-delegation; 7.7.2 Oversight; 7.7.3 Automation; 7.7.4 Automation; 7.7.5 Augmentation; 7.7.6 Automation; 7.7.7.1 Augmentation; 7.7.7.2 Augmentation; 7.7.7.3 Judgment; 7.7.7.4 Augmentation; 7.7.7.5 Automation; 7.7.8.1 Automation; 7.7.8.2 Augmentation; 7.7.8.3 Oversight; 7.8.1 Augmentation; 7.8.2 Agent-delegation; 7.8.3 Agent-delegation",
    "to": "Human-only for all 118 activities",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Sept 26, 2026: “I would initialize our current reference to the Human-only stage. The ceiling is our reference point for what needs to stay human by design.” GR-052; docs/wip/reference_model_assessment_layer_spec.html.",
    "reason": "A generic framework cannot know how any organization works today; the retired values were Claude's modeled judgments of typical practice. The reference now states only what is true of the work, and each organization's Current State comes from its assessment. The retired values are kept above, activity by activity.",
    "verified": "All 118 WR_DATA entries read Human-only; every Progression Ceiling, Consequence of Error and ceiling factor unchanged. Sandbox views render with no errors; selecting an organization overlays its assessed values and switching back restores the baseline."
  },
  {
    "id": "CL-010",
    "date": "2026-09-29",
    "requestedBy": "Tim",
    "kind": "wr-note",
    "changeType": "wording",
    "target": { "domain": "7.0", "activity": "7.2.1.1" },
    "summary": "Wording only: 7.2.1.1's ceiling note now says \u201cWRPM section 3\u201d instead of \u201cWRPM \u00a73\u201d.",
    "from": "superseding WRPM \u00a73's earlier open/undecided flag",
    "to": "superseding WRPM section 3's earlier open/undecided flag",
    "files": ["docs/sandbox/pcf7.html"],
    "source": "Tim, Sept 29, 2026: write section references out as \u201csection\u201d rather than the \u00a7 sign, across the register, specs and sandbox.",
    "reason": "Readability. The note sits on a working-relationship data line, so the changelog check requires an entry even for a wording change.",
    "verified": "7.2.1.1's Progression Ceiling, Current State, Consequence of Error and ceiling factors are unchanged; only the note's wording differs. reference-wr.json is unaffected."
  },
  {
    "id": "CL-011",
    "date": "2026-09-30",
    "requestedBy": "Tim",
    "kind": "wr-factor",
    "changeType": "correction",
    "target": {
      "domain": "7.0",
      "activity": "7.4.4"
    },
    "summary": "7.4.4's ceiling factors no longer include “Already at Top of Ramp”, and its ceiling note no longer refers to the M1–M5 maturity curve.",
    "from": "Factors: Standing Legal / Fiduciary Duty, Relational / Emotional Stakes, Human Judgment Floor, Already at Top of Ramp. Note opened: “Already at its human-side ceiling. The Accountable role (HRBP Manager) never changes across the real M1→M5 curve (95%→68%) — the mirror case to an activity already at Automation with no further runway.”",
    "to": "Factors: Standing Legal / Fiduciary Duty, Relational / Emotional Stakes, Human Judgment Floor. Note opens at “Grievances routinely stem from CBA violations or protected-activity retaliation…”, the rest unchanged.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/reference-wr.json"
    ],
    "source": "Tim, Sept 30, 2026, reviewing 7.4.4's ceiling panel after the grievance pilot pack flagged the factor: remove the M1–M5 maturity references, and remove Already at Top of Ramp if it is incorrect.",
    "reason": "Already at Top of Ramp describes an activity whose ceiling is Automation, with no further runway; 7.4.4's ceiling is Judgment. It was the only one of the 35 activities carrying that factor without an Automation ceiling. The M1–M5 maturity model was retired (Sept 25, 2026: Current State and Progression Ceiling only), and the sentence restated the old model rather than a reason for the ceiling. The three remaining factors are what hold the ceiling at Judgment.",
    "verified": "7.4.4's Progression Ceiling (Judgment), Current State and Consequence of Error (Critical) are unchanged. reference-wr.json regenerated with scripts/build-reference-wr.mjs; 7.4.4 remains not overridable (Critical), so no ceiling override is affected."
  },
  {
    "id": "CL-012",
    "date": "2026-09-30",
    "requestedBy": "Tim",
    "kind": "wr-note",
    "changeType": "wording",
    "target": {
      "domain": "7.0",
      "activity": "7.1.2.1, 7.1.2.5, 7.1.2.11, 7.2.3.2, 7.4.5, 7.5.3.1"
    },
    "summary": "Wording only: six ceiling notes now say “not a temporary gap” instead of “not a maturity gap”.",
    "from": "…the ceiling, not a maturity gap.",
    "to": "…the ceiling, not a temporary gap.",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Sept 30, 2026, after CL-011: remove the retired maturity vocabulary from the ceiling notes.",
    "reason": "The maturity model (M1–M5) was retired on Sept 25, 2026 in favour of Current State and Progression Ceiling. The phrase meant a real ceiling rather than a temporary shortfall; the new wording says that without the retired term.",
    "verified": "Ceilings, Current State, Consequence of Error and ceiling factors of all six activities are unchanged; only the note wording differs. reference-wr.json does not carry notes and is unaffected."
  },
  {
    "id": "CL-013",
    "date": "2026-09-30",
    "requestedBy": "Tim",
    "kind": "wr-note",
    "changeType": "wording",
    "target": {
      "domain": "7.0",
      "activity": "7.2.1.1, 7.2.1.3, 7.2.3.3, 7.2.5.1, 7.3.2.3, 7.3.4.5, 7.3.4.6, 7.4.1, 7.4.2"
    },
    "summary": "Wording only: nine ceiling notes no longer carry names, dates or change history — only the reason the ceiling sits where it does.",
    "from": "Notes opening or closing with decision records, e.g. “Resolved by Tim (Sept 20, 2026), superseding WRPM section 3's earlier open/undecided flag. See CL-002…”, “Decided by Tim (Sept 25, 2026), replacing the earlier Agent-delegation ceiling. See CL-004…”, “Moved up to High on individual walkthrough (Sept 14, 2026) —”, “Moved to Critical (Tim, Sept 16, 2026) —”.",
    "to": "The same notes with the decision records removed; each keeps its reason unchanged in substance.",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Sept 30, 2026, reviewing 7.2.1.1 in ABC Test Org's Assess panel: remove references to names and history from assessment cards.",
    "reason": "Reference notes are read by every assessed organization. Who decided a ceiling and what it replaced is maintenance history, already recorded in this changelog (CL-002, CL-004 and the Sept 14 and 16 walkthroughs); on an organization's card it reads as internal record-keeping and names people.",
    "verified": "Ceilings, Current State, Consequence of Error and ceiling factors of all nine activities are unchanged; only note wording differs. reference-wr.json does not carry notes and is unaffected. No ceiling note now names a person, a date or a changelog entry."
  },
  {
    "id": "CL-014",
    "date": "2026-10-02",
    "requestedBy": "Tim",
    "kind": "crud",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "role": "All Accountable roles other than the HRBP Manager"
    },
    "summary": "Activity-level CRUD confirmed and stored for the remaining 26 processes (95 activities); every process's CRUD is now derived from its activities. Ten work products added to the catalog, and nine old process links corrected.",
    "from": "Process-level CRUD stored for 26 processes; 39 work products; Performance Program with no creator; Workforce Plan created in 7.1.1, Policy Update Record in 7.1.3, Offer Letter in 7.2.3, Background Check Record in 7.2.4, Employee Master Record in 7.7.3, Retention Risk Score in 7.5.3; 7.3.3 updating the Performance Review; 7.5.3 reading it",
    "to": "ACTIVITY_CRUD for all 118 activities and no stored process CRUD; 49 work products (WP-7-40 HR Strategy, WP-7-41 Job Profile, WP-7-42 Succession Plan, WP-7-43 Compensation Plan, WP-7-44 Benefits Plan, WP-7-45 Benefits Claim, WP-7-46 HR Program, WP-7-47 Onboarding Program, WP-7-48 Learning Program, WP-7-49 Vendor Agreement) and a new system category, Document Management System; Performance Program created in 7.1.2.9; Workforce Plan created in 7.1.2.1, Policy Update Record in 7.1.2.10, Offer Letter in 7.2.4.1, Background Check Record in 7.2.5.1, Employee Master Record in 7.2.4.3, Retention Risk Score in 7.7.8.2; 7.3.3 and 7.5.3 no longer touch the Performance Review",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Oct 2, 2026: “Accept all” to the six questions in docs/wip/activity_crud_remaining_roles.html.",
    "reason": "Same method as CL-007: each activity's CRUD is reasoned from the activity, never inherited from its process. Each correction moves a create to the activity that produces the work product, or drops a link no activity supports. Outputs other activities rely on were added to the catalog; five pieces of single-activity working material were left out.",
    "verified": "All 37 processes derive their CRUD from their activities, with no warning from applyActivityCrud(). Across the 118 activities every work product has exactly one creating process. 209 new activity links match the reviewed draft. Sandbox views and the Work-Product Catalog render with no errors; every Current State and Progression Ceiling unchanged."
  },
  {
    "id": "CL-015",
    "date": "2026-10-06",
    "requestedBy": "Tim",
    "kind": "wr-order",
    "changeType": "correction",
    "target": {
      "domain": "7.0"
    },
    "summary": "Ramp order corrected: Augmentation now comes before Oversight. Human-only → Judgment → Augmentation → Oversight → Agent-delegation → Automation.",
    "from": "Human-only → Judgment → Oversight → Augmentation → Agent-delegation → Automation; % H anchors Oversight 62, Augmentation 48; gates Judgment → Oversight, Oversight → Augmentation, Augmentation → Agent-delegation",
    "to": "Human-only → Judgment → Augmentation → Oversight → Agent-delegation → Automation; % H anchors Augmentation 62, Oversight 48 (colors moved with the positions); gates Judgment → Augmentation, Augmentation → Oversight, Oversight → Agent-delegation, with re-sequenced evidence",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/assess-panel.js",
      "src/index.js"
    ],
    "source": "Tim, Oct 6, 2026, reviewing a work-element breakdown of 7.2.1.1 by stage: “It seems like AI does more work in Oversight than it does in Augmentation?” … “This is a real error. There's no question we have to make the changes.”",
    "reason": "By the locked definitions, Oversight hands AI the complete work product with a person approving each instance, while Augmentation keeps the person doing the work with AI assisting. Broken into work elements, Oversight moves more of the work to AI, so it belongs further along the ramp. The definitions themselves are unchanged. The assessment questions already asked about Augmentation before Oversight. New Judgment → Augmentation evidence is drafted for Tim and GiGi to confirm; the old Judgment → Oversight evidence moved to Augmentation → Oversight, and the old Oversight → Augmentation and Augmentation → Agent-delegation evidence combined into Oversight → Agent-delegation.",
    "verified": "Every ramp order in the sandbox, the assessment panel and the Worker now matches. Sandbox views render with no errors. Pills now count Judgment, Augmentation and Oversight together as a person deciding, doing or approving every instance. The Worker must be redeployed for its override check to use the new order. Production pages and the methodology .docx still show the old order; they are fixed in the rebuild."
  },
  {
    "id": "CL-016",
    "date": "2026-10-06",
    "requestedBy": "Tim",
    "kind": "wr-ceiling",
    "changeType": "correction",
    "target": {
      "domain": "7.0",
      "activity": "7.1.2.5, 7.1.2.10, 7.1.2.12, 7.1.2.16, 7.3.2.3, 7.5.1.2, 7.5.1.8, 7.5.1.9, 7.5.3.1, 7.7.2"
    },
    "summary": "With the corrected order, ten ceilings move to the category their notes describe: eight from Augmentation to Oversight, two from Oversight to Augmentation.",
    "from": "Augmentation: 7.1.2.5, 7.1.2.10, 7.1.2.12, 7.1.2.16, 7.3.2.3, 7.5.1.2, 7.5.1.8, 7.5.1.9. Oversight: 7.5.3.1, 7.7.2",
    "to": "Oversight: 7.1.2.5, 7.1.2.10, 7.1.2.12, 7.1.2.16, 7.3.2.3, 7.5.1.2, 7.5.1.8, 7.5.1.9. Augmentation: 7.5.3.1, 7.7.2",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/reference-wr.json"
    ],
    "source": "Tim, Oct 6, 2026, accepting the proposed ceilings with the ramp-order correction (CL-015).",
    "reason": "Under the old order Augmentation sat above Oversight, so it was the last stop for a duty that needs a person. The eight legal and fiduciary ceilings describe a sign-off on each instance (“the fiduciary sign-off is the ceiling”, “someone has to vouch for the record”), which is Oversight. The two duty-of-care ceilings describe a person staying “meaningfully present… even with strong AI assistance”, which is Augmentation. 7.2.1.3, 7.6.3.1 and 7.7.8.3 stay at Oversight. Ceiling factors, Consequence of Error and notes are unchanged.",
    "verified": "reference-wr.json regenerated (version 7b9a054b8315); assessments stamped with the earlier version of these ten activities now show 'reference changed'. Ceilings at Oversight or below stay 41; none moved to Agent-delegation or Automation. Verification points recount to 67 and unchecked hand-offs stay 22, on the same nine activities."
  },
  {
    "id": "CL-017",
    "date": "2026-10-15",
    "requestedBy": "Tim + GiGi",
    "kind": "wr-ceiling",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activity": "7.1.1.1, 7.1.1.2, 7.1.1.3, 7.1.1.4, 7.1.1.6, 7.1.1.8, 7.1.1.10, 7.1.2.1, 7.1.2.2, 7.1.2.3, 7.1.3.4, 7.1.4, 7.2.1.1, 7.2.3.1, 7.2.3.2, 7.2.3.4, 7.2.4.2, 7.3.2.1, 7.3.2.2, 7.3.3.2, 7.3.3.4, 7.4.1, 7.4.2, 7.4.3, 7.4.4, 7.5.1.1, 7.6.1, 7.7.7.3, 7.2.5.1, 7.2.5.4, 7.3.4.6, 7.5.1.5, 7.5.4, 7.6.2.2, 7.6.2.3, 7.7.4, 7.7.6, 7.2.1.4"
    },
    "summary": "GR-058 applied: 37 Progression Ceilings derived from their element ceilings (28 Judgment to Augmentation; 9 Automation to Agent-delegation by the Consequence of Error gates) and 7.2.1.4's Consequence of Error raised from Low to Moderate.",
    "from": "Judgment: 7.1.1.1, 7.1.1.2, 7.1.1.3, 7.1.1.4, 7.1.1.6, 7.1.1.8, 7.1.1.10, 7.1.2.1, 7.1.2.2, 7.1.2.3, 7.1.3.4, 7.1.4, 7.2.1.1, 7.2.3.1, 7.2.3.2, 7.2.3.4, 7.2.4.2, 7.3.2.1, 7.3.2.2, 7.3.3.2, 7.3.3.4, 7.4.1, 7.4.2, 7.4.3, 7.4.4, 7.5.1.1, 7.6.1, 7.7.7.3. Automation: 7.2.5.1, 7.2.5.4, 7.3.4.6, 7.5.1.5, 7.5.4, 7.6.2.2, 7.6.2.3, 7.7.4, 7.7.6. 7.2.1.4 Consequence of Error: Low (reversibility).",
    "to": "Augmentation: 7.1.1.1, 7.1.1.2, 7.1.1.3, 7.1.1.4, 7.1.1.6, 7.1.1.8, 7.1.1.10, 7.1.2.1, 7.1.2.2, 7.1.2.3, 7.1.3.4, 7.1.4, 7.2.1.1, 7.2.3.1, 7.2.3.2, 7.2.3.4, 7.2.4.2, 7.3.2.1, 7.3.2.2, 7.3.3.2, 7.3.3.4, 7.4.1, 7.4.2, 7.4.3, 7.4.4, 7.5.1.1, 7.6.1, 7.7.7.3. Agent-delegation: 7.2.5.1, 7.2.5.4, 7.3.4.6, 7.5.1.5, 7.5.4, 7.6.2.2, 7.6.2.3, 7.7.4, 7.7.6. 7.2.1.4 Consequence of Error: Moderate (legal, reversibility).",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/reference-wr.json"
    ],
    "source": "GR-058, approved by Tim and GiGi on Oct 15, 2026: the work-element model, with each activity ceiling derived from its element ceilings and the Consequence of Error checked at the two steps where a person stops seeing every instance. Both said every resulting change goes into one change-log entry.",
    "reason": "Broken into its seven work elements, a Judgment ceiling forbade AI from assisting at all, though the ceiling factors hold only specific elements (Draft and Decide, plus those each factor names); AI may assist with the rest, which is Augmentation, with the person still writing the work and making the call. The nine Automation ceilings each carry a legal factor that holds an element with a person, which the old derivation skipped at Automation; the gate closes Agent-delegation to Automation for them, so a person decides each flagged instance. 7.2.1.4's posting carries required notices (EEO, pay range), so an error has legal exposure.",
    "verified": "The 37 moves are exactly those the approved element-ceilings stress test and four-view sketch compute with the gates on. No Current State is past its new ceiling. Ceilings now: Augmentation 30, Oversight 11, Agent-delegation 44, Automation 33. reference-wr.json regenerated (version 424acc01cb7b); organization assessments stamped with the earlier version of these activities now show 'reference changed' until reassessed. Sandbox views render with no errors."
  },
  {
    "id": "CL-018",
    "date": "2026-10-15",
    "requestedBy": "Tim + GiGi",
    "kind": "raci",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activity": "all 118 activities"
    },
    "summary": "RACI moved from the process level to the activity level (GR-060): each of the 118 activities has its own Accountable, Responsible, Consulted and Informed roles, held in ACTIVITY_RACI.",
    "from": "RACI per process (37 L3 processes); every activity inherited its process's four letters.",
    "to": "RACI per activity (118 activities), from the confirmed activity-level draft (docs/wip/activity_raci_draft.html). 28 activities change Accountable role. Participants outside the role catalog (Hiring Managers*, Legal*, Finance*, Managers*, Marketing*, All Managerial-tier) are kept separately from the catalog roles.",
    "files": [
      "docs/sandbox/pcf7.html"
    ],
    "source": "Tim, Oct 10, 2026: move RACI to the activity level, more accurate for accountability. GiGi confirmed the role assignments, Oct 15, 2026.",
    "reason": "Accountability is decided activity by activity: a process's Accountable role is not the role that answers for each of its activities, and the decision points (GR-021) and the Human Accountability Anchor are read per activity.",
    "verified": "118 activities, each with an Accountable role in the role catalog; every R, C and I role is in the catalog, with outside participants listed separately (six tokens split from 'Hiring Managers*' in the draft corrected). The Work view and the assessment panel read it; the RACI Table and People views still show the process-level RACI until the People view moves into the four views (GR-059)."
  },
  {
    "id": "CL-019",
    "date": "2026-10-15",
    "requestedBy": "Tim",
    "kind": "work-elements",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activity": "all 118 activities"
    },
    "summary": "Work Element Reference Data added for all 118 activities (GR-058), held in WORK_ELEMENTS: each activity's control element, what each of its work elements acts on, and the elements that do not apply.",
    "from": "Element phrases for three worked examples (7.2.1.1, 7.2.1.4, 7.4.4); every other activity had all seven elements, Decide as its control element, and no phrases.",
    "to": "Phrases for every element of all 118 activities, grounded in each activity's work products (CRUD) and roles. Of the 115 new entries, 13 mark 26 elements as not part of the activity, each with where that work happens instead. The three worked examples are unchanged. 10 activities whose decision is made at another activity have Verify as their control element: 7.1.1.7, 7.1.3.3, 7.2.1.2, 7.2.1.6, 7.2.5.2, 7.3.2.3, 7.5.2.1, 7.7.7.5, 7.7.8.1, 7.8.3.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/four_views.html"
    ],
    "source": "Tim, Oct 15, 2026: write the element phrases for the remaining activities (GR-058, approved by Tim and GiGi Oct 15).",
    "reason": "The work-element model (GR-058) needs each activity's elements to show what moves to AI at each step and to assess an organization element by element; the stage, the element ceilings and the decision points are all read from them.",
    "verified": "Run through the model before and after: no Progression Ceiling changes (Augmentation 30, Oversight 11, Agent-delegation 44, Automation 33), still 85 decision points and the same 12 activities needing a named control. The only change is the decision-point element of the 10 activities above, from Decide to Verify. Three stay decision points, now on Verify (7.1.1.7 and 7.1.3.3 on flagged exceptions, 7.3.2.3 on every instance); the seven at Automation are decided or verified elsewhere or need a named control, as before."
  },
  {
    "id": "CL-020",
    "date": "2026-10-21",
    "requestedBy": "Tim",
    "kind": "raci",
    "changeType": "decision",
    "target": {
      "domain": "7.0"
    },
    "summary": "Process RACI is no longer stored (GR-060): each of the 37 processes' RACI is computed from its activities' RACI (ACTIVITY_RACI) and shown in the People view's RACI by process.",
    "from": "A stored RACI on each of the 37 L3 processes in PCF7, kept for comparison after CL-018 and read by the four views only to start each activity's roles.",
    "to": "No stored process RACI. A process's owner is the role Accountable for most of its activities; on a tie, the one Accountable for the highest Consequence of Error, then the more senior role. Other roles Accountable for some activities are Also Accountable; every other role takes the strongest letter it holds on any activity. Against the stored values, two owners change: 7.2.3 Screen and select candidates, Recruiter to Director of TA (two activities each; Director of TA holds 7.2.3.4, Critical), and 7.5.3 Manage employee assistance and retention, HR Generalist (Accountable for neither activity) to HRBP Manager. 18 of 37 processes differ in at least one role (docs/wip/process_raci_sketch.html). No activity's RACI changes.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/four_views.html",
      "scripts/check-changelog-audit.mjs"
    ],
    "source": "Tim, Oct 21, 2026: build the process RACI from the activities into the People view (GR-060), after reviewing the sketch.",
    "reason": "A stored process RACI can drift from the activities it summarizes; computed, it always agrees with them, as process CRUD already does.",
    "verified": "The People view's RACI by process matches the sketch for all 37 processes (owner and every role's letter). The four views read each activity's roles from ACTIVITY_RACI; the unused RACI parsing helpers are removed from pcf7.html. The change-log audit now tracks ACTIVITY_RACI."
  },
  {
    "id": "CL-021",
    "date": "2026-11-17",
    "requestedBy": "Tim",
    "kind": "gdp",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activities": [
        "7.4.4",
        "7.6.1"
      ]
    },
    "summary": "Governed Decision Point records are master data (GR-042): GDP_RECORDS holds the written fields of each control point's record, starting with 7.4.4 and 7.6.1 as approved on Nov 5.",
    "from": "No structured record. 7.4.4 and 7.6.1 had prose Governed Decision Point entries, rewritten as records in docs/wip/gdp_record_sketch.html; the decision point box said only which fields a record needs at the activity's Consequence of Error.",
    "to": "GDP_RECORDS in pcf7.html, one activity per line: escalation path (condition, role, who joins), override, documentation, review cadence, and a trigger condition where AI leads. 7.4.4 (Critical) and 7.6.1 (High) carry the sketch's values. Owner, decides or verifies, and work products are read from ACTIVITY_RACI, WORK_ELEMENTS and ACTIVITY_CRUD. The other 83 control points have no record yet and show which required fields are missing.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/four_views.html",
      "scripts/check-changelog-audit.mjs"
    ],
    "source": "GR-042 design approved by Tim and GiGi on the Nov 5, 2026 call; register next action: build GDP_RECORDS starting with 7.4.4 and 7.6.1.",
    "reason": "A record kept as master data can be checked: the decision point box shows it field by field, and Findings counts control points missing a field their rating requires.",
    "verified": "The Work view's decision point box for 7.4.4 and 7.6.1 shows every field matching the sketch; the other control points list their missing required fields; Findings' count matches the 85 control points by rating. The change-log audit now tracks GDP_RECORDS."
  },
  {
    "id": "CL-022",
    "date": "2026-11-17",
    "requestedBy": "Tim",
    "kind": "gdp",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activities": [
        "7.1.1.2",
        "7.1.1.8",
        "7.1.2.2",
        "7.1.2.3",
        "7.1.2.5",
        "7.1.2.6",
        "7.1.2.10",
        "7.1.2.12",
        "7.2.1.3",
        "7.2.3.2",
        "7.2.3.3",
        "7.2.3.4",
        "7.2.4.2",
        "7.2.5.1",
        "7.3.2.2",
        "7.3.2.3",
        "7.3.3.4",
        "7.3.4.5",
        "7.3.4.6",
        "7.4.1",
        "7.4.2",
        "7.4.5",
        "7.5.1.1",
        "7.5.1.2",
        "7.5.1.5",
        "7.5.4",
        "7.6.2.2",
        "7.6.2.3",
        "7.6.3.1",
        "7.7.6",
        "7.7.7.3",
        "7.7.8.3"
      ]
    },
    "summary": "Proposed Governed Decision Point records for the other 32 High and Critical control points (GR-042), for Tim and GiGi to review.",
    "from": "Only 7.4.4 and 7.6.1 had a record (CL-021); the other 32 High and Critical control points showed their required fields as not written.",
    "to": "32 records marked proposed: 3 Critical (7.2.3.4, 7.4.1, 7.4.2) and 29 High, one of them the verification point 7.3.2.3. Each with escalation path, override, documentation and review cadence, and a trigger condition for the 11 that are AI-led at their ceiling. Escalations go to the owner's reports-to or a role already Consulted or Informed unless the record says why not; CHRO-owned decisions escalate to a Governance Body* that each organization must evidence.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/four_views.html",
      "docs/wip/requirements-data.js",
      "docs/wip/gdp_record_review.html"
    ],
    "source": "GR-042 next action: write the High and Critical records, proposed, for review (Tim, Nov 17, 2026).",
    "reason": "High and Critical control points need every field; writing them as proposals from each activity's RACI, reporting line and Consequence of Error note lets Tim and GiGi react rather than draft.",
    "verified": "Every escalation role is in the role catalog or marked * as outside it; every record has the fields its rating requires, and the trigger condition exactly where the control point is AI-led; Findings shows 34 of 85 control points with every required field, with none missing at High or Critical."
  },
  {
    "id": "CL-023",
    "date": "2026-11-28",
    "requestedBy": "Tim",
    "kind": "gdp",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activities": [
        "7.1.1.1",
        "7.1.1.3",
        "7.1.1.4",
        "7.1.1.5",
        "7.1.1.6",
        "7.1.1.7",
        "7.1.1.9",
        "7.1.1.10",
        "7.1.2.1",
        "7.1.2.4",
        "7.1.2.7",
        "7.1.2.8",
        "7.1.2.9",
        "7.1.2.11",
        "7.1.2.13",
        "7.1.2.15",
        "7.1.2.16",
        "7.1.3.3",
        "7.1.3.4",
        "7.1.4",
        "7.2.1.1",
        "7.2.2.1",
        "7.2.2.2",
        "7.2.2.4",
        "7.2.3.1",
        "7.2.4.3",
        "7.2.5.4",
        "7.3.1.1",
        "7.3.1.3",
        "7.3.2.1",
        "7.3.3.1",
        "7.3.3.2",
        "7.3.4.1",
        "7.3.4.4",
        "7.4.3",
        "7.5.1.3",
        "7.5.1.4",
        "7.5.1.7",
        "7.5.1.8",
        "7.5.1.9",
        "7.5.3.1",
        "7.5.3.2",
        "7.6.2.4",
        "7.7.2",
        "7.7.4",
        "7.7.5",
        "7.7.7.1",
        "7.7.7.2",
        "7.7.7.4",
        "7.7.8.2",
        "7.8.1"
      ]
    },
    "summary": "Proposed Governed Decision Point records for the 51 Low and Moderate control points (GR-042), for Tim and GiGi to review by process group.",
    "from": "The 30 Moderate and 21 Low control points had no record, so each showed its required fields as missing (51 of 85 control points).",
    "to": "51 records marked proposed: 30 Moderate, each with escalation path and override and, for the 12 AI-led at their ceiling, a trigger condition; 21 Low, each AI-led, with override and trigger condition. Same conventions as the 32 High and Critical records: escalations go to the owner's reports-to, CHRO-owned decisions to a Governance Body*, roles outside the catalog marked *.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/wip/requirements-data.js",
      "docs/wip/gdp_record_review.html"
    ],
    "source": "GR-042 next action: proposed records for the Moderate and Low control points (Tim, Nov 28, 2026), after Tim approved the 32 High and Critical records.",
    "reason": "Moderate needs escalation and override; Low needs override; an AI-led control point also needs its trigger condition. Writing them as proposals lets Tim and GiGi react rather than draft, and one vote per process group keeps the review load down.",
    "verified": "Every record has the fields its rating requires and no others, with the trigger condition exactly where the control point is AI-led; every escalation role is in the role catalog or marked *; Findings shows 85 of 85 control points with every required field."
  },
  {
    "id": "CL-024",
    "date": "2026-11-28",
    "requestedBy": "Tim",
    "kind": "crud",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activities": [
        "7.1.1.7",
        "7.1.1.9",
        "7.1.2.6",
        "7.1.2.11",
        "7.1.3.3",
        "7.2.2.1",
        "7.2.3.1",
        "7.5.1.3",
        "7.5.1.4",
        "7.5.1.7",
        "7.6.2.4",
        "7.7.7.1",
        "7.7.7.2",
        "7.7.7.3",
        "7.7.7.4",
        "7.7.8.2"
      ]
    },
    "summary": "Every control point's decision now lands in a work product in the catalog: 15 control points that created, updated or deleted none get one, and Work products becomes a required field on every Governed Decision Point record (GR-042).",
    "from": "15 of the 85 control points touched no work product beyond reading: 7.1.1.7, 7.1.1.9, 7.1.2.6, 7.1.2.11, 7.1.3.3, 7.2.2.1, 7.2.3.1, 7.5.1.3, 7.5.1.4, 7.5.1.7, 7.6.2.4, 7.7.7.1, 7.7.7.2, 7.7.7.3, 7.7.7.4; HR Analytics Report created in 7.7.8.2; Work products shown on a record but not required.",
    "to": "Communication Record (WP-7-37) updated in 7.1.1.7, 7.1.1.9 and 7.1.3.3; HR Program (WP-7-46) updated in 7.1.2.6 and 7.2.2.1; HR Inquiry Case (WP-7-29) updated in 7.1.2.11; System Configuration Record (WP-7-31) updated in 7.2.3.1; Compensation Plan (WP-7-43) updated in 7.5.1.3 and 7.5.1.4, Benefits Plan (WP-7-44) in 7.5.1.3; Retention Risk Score (WP-7-22) updated in 7.5.1.7; Separation Record (WP-7-26) updated in 7.6.2.4; HR Analytics Report (WP-7-34) created in 7.7.7.1 and updated in 7.7.7.2, 7.7.7.3, 7.7.7.4 and 7.7.8.2. A record with no work product shows Work products as missing.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/four_views.html",
      "docs/wip/gdp_record_review.html"
    ],
    "source": "Tim, Nov 28, 2026: “shouldn't we have work products in the catalog for every GDP record?”, then yes to the proposed mapping.",
    "reason": "A decision with no work product has nowhere to be documented or audited, and two of the 15 are High (7.1.2.6, 7.7.7.3), whose records require each decision documented. Each work product keeps one creating process: where the proposed create would have given a second process a create, it is an update instead, and HR Analytics Report is now created where an analysis is scoped (7.7.7.1) rather than where its findings are drawn (7.7.8.2). No work product was added to the catalog.",
    "verified": "All 85 control points create, update or delete at least one work product; every work product still has exactly one creating process; Findings shows 0 of 85 control points missing a required field."
  },
  {
    "id": "CL-025",
    "date": "2026-12-05",
    "requestedBy": "Tim",
    "kind": "business-rules",
    "changeType": "decision",
    "target": {
      "domain": "7.0"
    },
    "summary": "The Business Rules Catalog becomes master data: its 18 rules move into the sandbox as BUSINESS_RULES, the catalog page becomes a live view of them, and the four views' gate assessments read their rule text from the same table (GR-050).",
    "from": "Rule wording lived in the catalog sketch (docs/wip/business_rules_catalog_sketch.html), with BR-16, BR-17 and BR-18 copied by hand into four_views.html. BR-14 said the decision point record box was planned and did not list Work products as required; BR-15's list of tracked values stopped at work elements; BR-16 to BR-18 named the readiness pilot worksheet and the step evidence record as where they apply.",
    "to": "BUSINESS_RULES in docs/sandbox/pcf7.html, one rule per line (16 adopted, 2 proposed), handed to the four views through FV_SOURCE. docs/wip/business_rules_catalog.html reads it live; the sketch's address redirects there. BR-14 matches the built record (Work products and override on every record, trigger where AI leads, escalation from Moderate, documentation and review cadence from High), and its example counts the records by rating. BR-15 adds decision point records and business rules to the tracked values. BR-16 to BR-18 name the Readiness Gate assessments they apply in. The CI check now tracks BUSINESS_RULES.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/four_views.html",
      "docs/wip/business_rules_catalog.html",
      "docs/wip/business_rules_catalog_sketch.html",
      "docs/wip/index.html",
      "docs/wip/requirements-data.js",
      "docs/wip/requirements_register.html",
      "scripts/check-changelog-audit.mjs"
    ],
    "source": "Tim, Dec 5, 2026: go ahead with the BUSINESS_RULES master-data table and live view proposed on the sketch (GR-050).",
    "reason": "The gate assessments carried hand copies of three rules, kept in sync by a comment. With the wording in one table beside the other master data, a rule is changed once, the change is logged and checked by CI like any other master data, and every page that shows it follows.",
    "verified": "All 18 rules carry the sketch's wording except the four updated above; BR-16 to BR-18 in the gate assessments render the same text as before; every rule's worked example computes without an error when the catalog page's code is run against the sandbox file; BR-14 counts 85 control points, 2 approved and 83 proposed, none missing a required field, matching Findings; the CI check passes with this entry and fails on a rule edit without one."
  },
  {
    "id": "CL-026",
    "date": "2026-12-30",
    "requestedBy": "Tim",
    "kind": "wr-ceiling",
    "changeType": "decision",
    "target": {
      "domain": "7.0",
      "activity": "7.1.1.5"
    },
    "summary": "7.1.1.5 Determine HR costs: Progression Ceiling lowered from Agent-delegation to Oversight, so the CHRO approves every HR budget. Consequence of Error stays Moderate, with its reason rewritten.",
    "from": "Ceiling Agent-delegation, ceiling factors Technical readiness gap and Governance / sign-off. The Moderate rating rested on “a draft CHRO reviews before it's acted on”. The decision point record carried a trigger condition for flagged instances.",
    "to": "Ceiling Oversight, ceiling factors Accountability and Governance / sign-off. Consequence of Error Moderate (operational / financial), because the budget is reconciled to Finance's figures, money is committed through later approvals, and it can be corrected in-year or at the next cycle. The record's trigger condition is removed and its override wording matches the other person-decided records.",
    "files": [
      "docs/sandbox/pcf7.html",
      "docs/sandbox/reference-wr.json",
      "docs/wip/who_decides_sketch.html",
      "docs/wip/requirements-data.js"
    ],
    "source": "Tim, Dec 30, 2026, on the review of 7.1.1.5 raised by the who-decides sketch (GR-029, GR-030). For GiGi to confirm with her vote on that sketch.",
    "reason": "The rating and the ceiling contradicted each other: Moderate relied on the CHRO's review, which an Agent-delegation ceiling removes, and under BR-07 a flagged budget line would have gone to Director of HR Ops. The record's own trigger already required a person to decide the total budget before it is submitted, which is every instance. Workforce planning (7.1.2.1) and the staffing plan (7.2.1.1), which feed the budget, are held by an accountability duty; the budget had none. Oversight rather than Augmentation because the cost model is calculation AI can propose and the CHRO approves, the reading Tim confirmed for this activity's stage on Sept 14, 2026.",
    "verified": "Run through the model before and after: only 7.1.1.5's ceiling moves (Augmentation 30, Oversight 12, Agent-delegation 43, Automation 33). % H at the ceiling: 7.1.1.5 28 to 48, CHRO 54 to 57, 7.1.1 52 to 54, all of 7.0 33 to 34. Still 85 control points, none missing a required field. Under the as-built People measures no role's work left or High or Critical share changes; under proposed BR-21 CHRO goes from 7 to 8 activities left. ABC Test Org's Current State for it (Augmentation) is within the new ceiling. reference-wr.json regenerated (version a743160608bd); an assessment of this activity stamped with the earlier version shows 'reference changed'."
  }
];
