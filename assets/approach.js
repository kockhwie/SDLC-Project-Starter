const form = document.querySelector('#approachForm');
const result = document.querySelector('#recommendation');

// Start every question blank. defaultSelected makes "Clear answers" return to blank.
for (const select of form.querySelectorAll('select')) {
  const blank = new Option('Choose an answer', '');
  blank.disabled = true;
  blank.defaultSelected = true;
  select.prepend(blank);
  select.value = '';
  select.required = true;
}

// A shown result is stale once answers change or are cleared.
form.addEventListener('change', () => { result.hidden = true; });
form.addEventListener('reset', () => { result.hidden = true; });

function recommend(v) {
  const uncertain = ['evolving', 'high', 'unsure'].includes(v.uncertainty);
  const highRisk = v.risk !== 'ordinary';
  const controlled = v.constraints !== 'flexible';
  let title, summary;
  const reasons = [], risks = [], practices = [];

  // Step 1: choose the work rhythm.
  if (v.work === 'flow') {
    title = 'Flow-based work';
    summary = 'Visualise incoming work, limit work in progress and make priority and service policies visible.';
    reasons.push('Work arrives continuously or priorities move.');
    risks.push('Unbounded intake can crowd out reliability, discovery or planned commitments.');
  } else if (v.delivery === 'no') {
    title = 'Planned delivery with early validation';
    summary = 'Plan towards one complete release, but prototype, integrate and test early so problems do not wait until the end.';
    reasons.push('Most value depends on one complete delivery.');
    risks.push('Late user feedback and late integration can cause expensive rework.');
  } else if (uncertain) {
    title = 'Iterative delivery with frequent feedback';
    summary = 'Understand a slice, design, build and verify it, then use what you learned to choose the next one. Scrum or Kanban may fit.';
    reasons.push('Important needs or solution details are still uncertain.');
    risks.push('Frequent feedback takes real stakeholder time.');
  } else {
    title = 'Lightweight iterative delivery';
    summary = 'Agree the goal, scope and acceptance checks, deliver a small useful slice, then adjust the plan using evidence.';
    reasons.push('Needs are mostly clear and value can arrive in parts.');
    risks.push('Even a small project needs clear ownership and release readiness.');
  }

  // Step 2: add controls. These apply to every rhythm.
  if (controlled) {
    title += ', inside a controlled baseline';
    summary += ' Agree what is committed, who approves changes to it and what the team can reprioritise on its own.';
    reasons.push(v.constraints === 'formal'
      ? 'Contract or governance approvals constrain changes.'
      : 'There is an agreed scope, budget or date baseline.');
    risks.push('Slow approvals can delay learning. Name who decides and how quickly.');
    practices.push('Record changes to approved commitments and get approval before starting the changed work.');
  }
  if (highRisk) {
    title += ', with risk-led assurance';
    summary += ' Plan verification, evidence and accountable approvals around the consequences of failure.';
    reasons.push(v.risk === 'assured'
      ? 'External rules, safety concerns or formal evidence requirements apply.'
      : 'Failure would have a significant impact.');
    practices.push('Map each obligation, hazard or failure consequence to an owner, evidence and approval.');
  }

  if (v.work === 'mixed') {
    practices.push('Reserve capacity for ongoing work so it does not silently displace project work.');
  }
  if (v.delivery === 'partial') {
    practices.push('Plan the full cutover early, including migration and rollback.');
  }
  if (v.feedback === 'rare') {
    risks.push('Rare access to decision-makers raises the chance of building the wrong thing. Name a delegate or book focused reviews before starting.');
  }

  practices.push(
    'Agree the user journey, requirements and acceptance checks for each piece before building it.',
    'Test continuously, including security, data handling and operability.'
  );
  return { title, summary, reasons, risks, practices };
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const names = ['uncertainty', 'delivery', 'work', 'risk', 'feedback', 'constraints'];
  const answers = Object.fromEntries(names.map(n => [n, form.elements[n].value]));
  const r = recommend(answers);

  document.querySelector('#resultTitle').textContent = r.title;
  document.querySelector('#resultSummary').textContent = r.summary;
  for (const [id, items] of [['resultReasons', r.reasons], ['resultRisks', r.risks], ['resultPractices', r.practices]]) {
    document.getElementById(id).replaceChildren(...items.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
  }
  result.hidden = false;
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  result.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
});
