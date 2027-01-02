const form = document.querySelector('#approachForm');
const result = document.querySelector('#recommendation');

for (const select of form.querySelectorAll('select')) {
  const blank = new Option('Choose an answer', '');
  blank.disabled = true;
  blank.defaultSelected = true;
  select.prepend(blank);
  select.value = '';
  select.required = true;
}

form.addEventListener('change', () => { result.hidden = true; });
form.addEventListener('input', event => {
  if (event.target.id === 'outcome') result.hidden = true;
});
form.addEventListener('reset', () => { result.hidden = true; });

function recommend(v) {
  const highRisk = v.risk !== 'ordinary';
  const controlled = v.constraints !== 'flexible';
  const scrumReady = v.cadence === 'yes' && v.owner === 'yes' && ['available', 'some'].includes(v.feedback);
  let title, summary, alternative;
  const reasons = [], setup = [], risks = [];

  if (v.uncertainty === 'unsure') {
    title = 'Discovery first';
    summary = 'Do not choose Scrum or Kanban yet. Use a short M1 discovery step to confirm the user problem, current journey, intended outcome and biggest unknown. Then rerun this guide.';
    reasons.push('You selected that the user needs or solution have not been explored. A delivery framework cannot resolve that uncertainty by itself.');
    setup.push('Name the users and decision-maker; observe or interview users where possible.');
    setup.push('Write one intended outcome and one way to recognize progress.');
    setup.push('Map the current journey and test the riskiest assumption with a small prototype or example.');
    risks.push('Choosing a cadence before the problem is understood can make the team efficiently build the wrong thing.');
    alternative = 'After M1, choose Scrum if one Product Owner, a stable Sprint team and regular user reviews are available. Choose Kanban for continuous or interrupt-driven work.';
  } else if (v.work === 'flow') {
    title = 'Kanban';
    summary = 'Use a pull-based board for the continuous queue. Limit work in progress, make priority and urgent-work policies explicit, and review flow regularly.';
    reasons.push('You said requests or support arrive continuously. Kanban is designed to manage ongoing intake without promising a new Sprint for every request.');
    if (v.feedback !== 'rare') reasons.push('You can schedule user or stakeholder reviews, so discovery and feedback can remain visible work items.');
    setup.push('Map the path from request and discovery through design, build, verification and release.');
    setup.push('Agree entry/exit policies, a WIP limit, and how urgent work can interrupt the queue.');
    setup.push('Keep UX, testing, security and release checks in the workflow when they apply.');
    risks.push('Without WIP limits and intake rules, the board can become a list of too many started tasks.');
    if (v.feedback === 'rare') risks.push('Book decision dates or name a delegate; a flow board does not replace timely product decisions.');
    alternative = 'If this becomes a dedicated product team with stable capacity, a Product Owner and regular user reviews, consider Scrum for that team.';
  } else if (v.work === 'mixed' && v.delivery === 'no') {
    title = 'Kanban for intake, stage gates for the project';
    summary = 'Manage incoming support and requests with Kanban, and keep the project’s full cutover on explicit M1–M5 checkpoints. Validate UX and integration early inside those checkpoints.';
    reasons.push('The team handles continuous work alongside a project. The queue needs flow policies, while the project depends on a coordinated full delivery.');
    setup.push('Use a shared board with WIP limits, urgent-work policy and a protected view of project capacity.');
    setup.push('Set the project’s scope, acceptance and approvals at M1/M2, then plan early integration and user validation before M4.');
    setup.push('Keep M5 release, recovery and support approval explicit.');
    risks.push('Urgent work can starve the project unless capacity or service policies protect it.');
    alternative = 'If the project can be split into useful independent releases, consider Scrum for the project stream when Sprint capacity, a Product Owner and user reviews are available.';
  } else if (v.work === 'mixed' && scrumReady) {
    title = 'Scrumban';
    summary = 'Use Kanban to expose and limit mixed project and service work, with a regular Scrum planning and review cadence for the project stream.';
    reasons.push('Project work and ongoing requests share the team, so an unplanned queue needs visibility and WIP limits.');
    reasons.push('You also have a stable Sprint team, one Product Owner and access to reviews, so timeboxed goals can help the project stream.');
    setup.push('Use one visible board and set WIP and urgent-work policies for the shared team.');
    setup.push('Choose which project work is committed to each Sprint Goal; do not quietly add queue work to a Sprint.');
    setup.push('Keep a Product Owner, Sprint Review and retrospective, and review whether interrupts are breaking the plan.');
    risks.push('If service work regularly displaces the Sprint Goal, reduce commitments or run the work as Kanban instead.');
    alternative = 'Use Kanban alone if interruptions dominate and a reliable Sprint Goal is not possible. Keep formal client approvals separate from the board policy.';
  } else if (v.work === 'mixed') {
    title = 'Kanban for mixed work';
    summary = 'Use one flow system for project and ongoing work, with visible project checkpoints. Your answers do not yet support reliable Scrum Sprints.';
    reasons.push('The same team handles project and ongoing work, so intake and interruptions need to be visible together.');
    if (v.cadence !== 'yes') reasons.push('You said a stable Sprint cadence is not available or is not confirmed.');
    if (v.owner !== 'yes') reasons.push(v.owner === 'shared' ? 'Product decisions are shared, so the team needs one clear route for ordering work and resolving questions.' : v.owner === 'no' ? 'No single product decision-maker is assigned to order work and resolve questions.' : 'Product decision ownership has not been confirmed.');
    if (v.feedback === 'unsure') reasons.push('User review availability has not been confirmed.');
    setup.push('Set WIP limits and a clear policy for urgent work so project capacity is visible.');
    setup.push('Name who can answer product questions and keep M1–M5 approval points explicit.');
    setup.push('Schedule user reviews and design checks; continuous flow does not mean skipping discovery or UX.');
    risks.push('Project work can be starved by urgent requests unless capacity or service policies protect it.');
    alternative = 'If you can protect a stable project stream and provide a Product Owner and regular user reviews, consider Scrumban or Scrum for that stream.';
  } else if (v.delivery === 'no') {
    title = 'Waterfall-style stage-gated delivery';
    summary = 'Plan the full delivery and approval sequence, but prototype, integrate and test early. A single final cutover is not a reason to postpone learning until the end.';
    reasons.push('You said most value depends on one complete delivery, so explicit milestones and a coordinated release plan fit the delivery shape.');
    if (controlled) reasons.push(v.constraints === 'formal' ? 'Contract or governance approvals need named decision points.' : 'There is an agreed scope, budget or date baseline to manage.');
    setup.push('At M1 and M2, agree the outcome, scope, exclusions, acceptance and decision rights.');
    setup.push('At M3, prototype uncertain UX and test interfaces or migration paths before full build.');
    setup.push('Plan M4 verification and UAT evidence early; define M5 go-live, rollback and support approval.');
    risks.push('Late integration or user feedback can still cause expensive rework; schedule early evidence checks inside the gates.');
    alternative = 'If users can benefit from independent slices after all, use Scrum when its team and Product Owner conditions are met; otherwise use Kanban with planned checkpoints.';
  } else if (scrumReady) {
    title = 'Scrum';
    summary = 'Use short Sprints with a Sprint Goal, a usable increment, a Sprint Review and a retrospective. Repeat discovery, design, build and verification for each slice.';
    reasons.push('You can deliver useful value in parts.');
    reasons.push('One Product Owner can order the backlog, users can review work, and the team can protect a regular Sprint cadence.');
    setup.push('Agree the product goal and order an initial Product Backlog; detail near-term journeys and acceptance checks first.');
    setup.push('Name the Product Owner and cross-functional team, choose a Sprint length, and agree a Definition of Done.');
    setup.push('Include UX, accessibility, security, testing and operability in the Definition of Done where they apply.');
    risks.push('If decision-makers miss reviews or the team is repeatedly interrupted, Sprint commitments become unreliable.');
    alternative = 'Switch to Kanban if continuous intake or interruptions make a stable Sprint Goal impractical. Use formal approval gates as a governance overlay when required.';
  } else {
    title = 'Kanban for project delivery';
    summary = 'Deliver the project as visible, prioritized work pulled through explicit stages. Keep planned M1–M5 decisions, but do not promise timeboxed Sprints your current team setup cannot support.';
    reasons.push('Useful value can be delivered in parts, so the team can learn before the full project is finished.');
    if (v.cadence !== 'yes') reasons.push('You said the team cannot yet protect a regular Sprint cadence.');
    if (v.owner !== 'yes') reasons.push(v.owner === 'shared' ? 'Product decisions are shared, so the team needs one clear route for ordering work and resolving questions.' : v.owner === 'no' ? 'No single product decision-maker is assigned to order work and answer questions.' : 'Product decision ownership has not been confirmed.');
    if (v.feedback === 'unsure') reasons.push('User review availability has not been confirmed; book review dates before relying on frequent feedback.');
    if (v.feedback === 'rare') reasons.push('User or decision-maker access is limited, so book explicit review points rather than assuming continuous feedback.');
    setup.push('Make discovery, design, build, verification and release work visible on the board.');
    setup.push('Set a WIP limit, a definition of ready, a definition of done and a policy for changing priorities.');
    setup.push('Book user and client review dates, even when work flows continuously.');
    risks.push('Without a Product Owner or named client delegate, important questions can still block work or remain unanswered.');
    alternative = 'Consider Scrum if one Product Owner becomes available, the team can protect Sprint capacity, and users can review increments regularly.';
  }

  let overlay = controlled
    ? `Governance overlay: keep the ${v.constraints === 'formal' ? 'formal approval points' : 'approved scope, budget or date baseline'} visible. After M2, client-approved scope changes still need an approved Change Request before changed work starts.`
    : 'Governance overlay: agree M1–M5 owners and decisions. After M2, client-approved scope changes still need an approved Change Request before changed work starts.';
  if (highRisk) overlay += ` Assurance overlay: map ${v.risk === 'assured' ? 'each applicable obligation or hazard' : 'the significant failure consequences'} to an owner, evidence and approval.`;

  return { title, summary, overlay, reasons, setup, risks, alternative };
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const names = ['uncertainty', 'delivery', 'work', 'risk', 'feedback', 'constraints', 'cadence', 'owner'];
  const answers = Object.fromEntries(names.map(name => [name, form.elements[name].value]));
  const recommendation = recommend(answers);

  document.querySelector('#resultTitle').textContent = recommendation.title;
  document.querySelector('#resultSummary').textContent = recommendation.summary;
  document.querySelector('#resultOutcome').textContent = form.elements.outcome.value.trim();
  document.querySelector('#resultOverlay').textContent = recommendation.overlay;
  document.querySelector('#resultAlternative').textContent = recommendation.alternative;
  for (const [id, items] of [['resultReasons', recommendation.reasons], ['resultSetup', recommendation.setup], ['resultRisks', recommendation.risks]]) {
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
