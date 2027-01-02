const documentLibrary = [
  { name: "Project Charter", phase: 1, small: true, purpose: "Problem, outcome, owner, constraints and go/no-go." },
  { name: "Risk Register", phase: 1, purpose: "Track risks, impact, response, owner and status." },
  { name: "As-Is Process Map", phase: 1, purpose: "Show how the work is done today and where it hurts." },
  { name: "User Personas", phase: 1, purpose: "Summarize representative users, goals and needs." },
  { name: "Feasibility Study", phase: 1, purpose: "Compare options and decide whether the work is practical." },
  { name: "Data Assessment", phase: 1, purpose: "Check existing data sources, quality, volume and sensitivity." },
  { name: "SOW (Statement of Work)", phase: 2, small: true, purpose: "Agree scope, deliverables, timing, terms and acceptance." },
  { name: "Project Plan", phase: 2, purpose: "Track milestones, tasks, owners and dependencies." },
  { name: "BRD (Business Requirements Document)", phase: 2, purpose: "Describe business objectives, needs, rules and success measures." },
  { name: "SRS (Software Requirements Specification) / FSD (Functional Specification Document)", phase: 2, small: true, purpose: "Describe users, journeys, behavior, business rules, exclusions and acceptance criteria." },
  { name: "RTM (Requirements Traceability Matrix)", phase: 2, purpose: "Link requirements to design references and tests." },
  { name: "Estimate", phase: 2, purpose: "Record effort, cost, assumptions and confidence." },
  { name: "User Journey Map", phase: 2, purpose: "Map a user’s actions, thoughts and pain points across a goal." },
  { name: "User Flow", phase: 2, purpose: "Show the screens and decisions along a user task." },
  { name: "Acceptance Criteria", phase: 2, purpose: "Define pass conditions in testable terms." },
  { name: "HLD (High Level Design)", phase: 3, small: true, purpose: "Show system parts, interfaces, module logic, data flow and security." },
  { name: "Wireframes", phase: 3, small: true, purpose: "Sketch screens, user paths and important states." },
  { name: "ADR (Architecture Decision Record)", phase: 3, small: true, purpose: "Record a technical choice, alternatives and consequences." },
  { name: "ERD (Entity Relationship Diagram)", phase: 3, small: true, purpose: "Show entities, keys, relationships and constraints." },
  { name: "Data Dictionary", phase: 3, purpose: "Define the meaning and rules for data fields." },
  { name: "Sitemap (Information Architecture)", phase: 3, purpose: "Organize pages and show their relationships." },
  { name: "UI Prototype", phase: 3, purpose: "Provide a clickable design for user feedback." },
  { name: "Design System", phase: 3, purpose: "Set shared visual, component and accessibility rules." },
  { name: "API Specification", phase: 3, purpose: "Define system endpoints, requests, responses and errors." },
  { name: "Design Review Record (PDR)", phase: 3, purpose: "Capture review findings, actions and verdict." },
  { name: "LLD (Low Level Design)", phase: 3, purpose: "Describe module internals, logic, data access and error handling." },
  { name: "UML Diagrams", phase: 3, purpose: "Describe software behavior or structure with standard diagrams." },
  { name: "Data Migration Plan", phase: 3, purpose: "Plan field mapping, trial runs, reconciliation and rollback." },
  { name: "Test Plan", phase: 3, purpose: "Define test levels, environments, entry and exit criteria." },
  { name: "Infrastructure Diagram", phase: 3, purpose: "Show environments, services, network and backups." },
  { name: "CR (Change Request)", phase: 3, small: true, purpose: "Record a scope change, its impact and client decision before changed work." },
  { name: "Status Report", phase: 4, purpose: "Summarize progress, next steps, blockers and decisions needed." },
  { name: "UAT (User Acceptance Testing) Scenarios", phase: 4, purpose: "Give users realistic acceptance tests with expected results." },
  { name: "Unit Tests", phase: 4, purpose: "Check individual pieces of code." },
  { name: "README (setup guide)", phase: 4, purpose: "Explain how to install, run and test the code." },
  { name: "Migration Scripts", phase: 4, purpose: "Apply and roll back versioned data or schema changes." },
  { name: "Test Cases", phase: 4, small: true, purpose: "Record repeatable steps, expected results and outcomes." },
  { name: "Bug Reports", phase: 4, purpose: "Record defects with steps, impact and evidence." },
  { name: "Test Summary Report", phase: 4, purpose: "Summarize test results, open defects and recommendation." },
  { name: "Deployment Plan", phase: 4, purpose: "List release checks, steps, verification and rollback." },
  { name: "Runbook", phase: 4, small: true, purpose: "Explain monitoring, support actions, restore and rollback." },
  { name: "UAT (User Acceptance Testing) Sign-off", phase: 4, small: true, purpose: "Record the client’s decision, results, defects and approver." },
  { name: "Handover Record", phase: 5, purpose: "List what was handed over, access, open issues and support contact." },
  { name: "User Manual", phase: 5, purpose: "Explain common user tasks, errors and support." },
  { name: "Release Notes", phase: 5, purpose: "Summarize changes, fixes and known issues in a release." },
  { name: "Backup and Restore Record", phase: 5, purpose: "Record evidence and results of a restore test." },
  { name: "Incident Report", phase: 5, purpose: "Record an incident’s timeline, impact, cause and follow-up." }
];

const documentPhaseNames = { 1: "Understand", 2: "Define", 3: "Design", 4: "Build", 5: "Release" };
const documentTemplateKeys = {
  "SOW (Statement of Work)": "SOW",
  "BRD (Business Requirements Document)": "BRD",
  "SRS (Software Requirements Specification) / FSD (Functional Specification Document)": "SRS / FSD",
  "RTM (Requirements Traceability Matrix)": "RTM",
  "HLD (High Level Design)": "HLD",
  "ADR (Architecture Decision Record)": "ADR",
  "ERD (Entity Relationship Diagram)": "ERD",
  "Sitemap (Information Architecture)": "Sitemap",
  "Design Review Record (PDR)": "Design Review Record",
  "LLD (Low Level Design)": "LLD",
  "CR (Change Request)": "CR",
  "README (setup guide)": "README",
  "UAT (User Acceptance Testing) Scenarios": "UAT Scenarios",
  "UAT (User Acceptance Testing) Sign-off": "UAT Sign-off"
};
const templateKeyFor = name => documentTemplateKeys[name] || name;
let documentSet = "small";
let documentPhase = 0;
const documentResults = document.getElementById("document-results");
const documentCount = document.getElementById("document-count");
const documentSearch = document.getElementById("document-search");

function renderDocumentLibrary() {
  const query = documentSearch.value.trim().toLowerCase();
  const matches = documentLibrary.filter(item =>
    (documentSet === "full" || item.small) &&
    (!documentPhase || item.phase === documentPhase) &&
    (!query || `${item.name} ${item.purpose}`.toLowerCase().includes(query))
  );

  documentCount.textContent = `${matches.length} ${matches.length === 1 ? "document" : "documents"} · ${documentSet === "small" ? "small project set" : "full set"}${documentPhase ? ` · M${documentPhase} ${documentPhaseNames[documentPhase]}` : ""}`;
  documentResults.innerHTML = matches.length
    ? matches.map(item => `<article class="document-index-row"><div><h3>${item.name}</h3><p>${item.purpose}</p></div><div class="document-index-tags"><span class="document-phase phase-${item.phase}">M${item.phase} · ${documentPhaseNames[item.phase]}</span><span class="document-set-tag ${item.small ? "core" : "extra"}">${item.small ? "Small set" : "Add when needed"}</span><a class="document-template-link" href="roles-and-templates.html?doc=${encodeURIComponent(templateKeyFor(item.name))}" aria-label="Get ${item.name} template in Word or Markdown">Get template</a></div></article>`).join("")
    : `<p class="document-empty">No documents match these filters. Choose another phase or clear the search.</p>`;
}

document.querySelectorAll("[data-doc-set]").forEach(button => button.addEventListener("click", () => {
  documentSet = button.dataset.docSet;
  document.querySelectorAll("[data-doc-set]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  renderDocumentLibrary();
}));

document.querySelectorAll("[data-doc-phase]").forEach(button => button.addEventListener("click", () => {
  documentPhase = Number(button.dataset.docPhase);
  document.querySelectorAll("[data-doc-phase]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  renderDocumentLibrary();
}));

documentSearch.addEventListener("input", renderDocumentLibrary);
renderDocumentLibrary();
