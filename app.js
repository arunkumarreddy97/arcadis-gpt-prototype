/* ArcadisGPT functional prototype: ask, check, deliver.
   Plain JavaScript, no build step. All content is fictional and answers are scripted. */
(function () {
'use strict';

var $ = function (s, r) { return (r || document).querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var uid = function (p) { return (p || 'id') + Math.random().toString(36).slice(2, 9); };
var I = window.icon;

/* ---------- Content ---------- */
var REFS = {
  w1: { title: 'Net zero water building strategies', site: 'energy.gov', type: 'Government', tone: 'blue', year: 2023, quote: 'Reduce demand first, then meet the rest with alternative sources.' },
  w2: { title: 'Rainwater and stormwater capture in buildings', site: 'mdpi.com · Water journal', type: 'Peer-reviewed', tone: 'green', year: 2021, quote: 'Roof runoff can supply toilet flushing and irrigation in most climates.' },
  w3: { title: 'Greywater reuse in commercial buildings', site: 'archdaily.com', type: 'Industry article', tone: '', year: 2022, quote: 'Greywater from basins and showers suits flushing after light treatment.' },
  w4: { title: 'On-site blackwater treatment systems', site: 'vendor blog', type: 'Vendor', tone: '', year: 2016, quote: 'Packaged systems can treat blackwater on site for reuse.' },
  c1: { title: 'Wastewater treatment: regulatory overview', site: 'eea.europa.eu', type: 'Government', tone: 'blue', year: 2024, quote: 'Stricter discharge limits apply from the revised Urban Wastewater Directive.' },
  c2: { title: 'Ageing assets in municipal treatment plants', site: 'iwa-network.org', type: 'Industry body', tone: '', year: 2022, quote: 'Many plants run equipment past its design life.' },
  c3: { title: 'Skills shortages in water utilities', site: 'oecd.org', type: 'Government', tone: 'blue', year: 2023, quote: 'Utilities report difficulty recruiting operators.' },
  c4: { title: 'Choosing biological or chemical treatment', site: 'sciencedirect.com', type: 'Peer-reviewed', tone: 'green', year: 2021, quote: 'The right process depends on influent characteristics.' },
  c5: { title: 'Cost overruns in water infrastructure', site: 'industry newsletter', type: 'Industry article', tone: '', year: 2018, quote: 'Coordination between providers drives overruns.' },
  m1: { title: 'Machine learning for wastewater process control', site: 'nature.com · npj Clean Water', type: 'Peer-reviewed', tone: 'green', year: 2023, quote: 'Models predict effluent quality hours ahead.' },
  m2: { title: 'Smart aeration control', site: 'vendor blog', type: 'Vendor', tone: '', year: 2019, quote: 'Predictive aeration can cut energy use by up to 30%.' },
  m3: { title: 'Digital twins for treatment plants', site: 'iwa-network.org', type: 'Industry body', tone: '', year: 2024, quote: 'Twins help test control changes safely.' },
  r1: { title: 'PFAS remediation technologies compared', site: 'itrcweb.org', type: 'Government', tone: 'blue', year: 2023, quote: 'Pump and treat with GAC remains the most used option.' },
  r2: { title: 'In-situ treatment of PFAS', site: 'sciencedirect.com', type: 'Peer-reviewed', tone: 'green', year: 2022, quote: 'Colloidal activated carbon shows promise for plume control.' },
  r3: { title: 'Foam fractionation field trials', site: 'mdpi.com · Water journal', type: 'Peer-reviewed', tone: 'green', year: 2024, quote: 'Foam fractionation removed long-chain PFAS effectively.' }
};

var TOPICS = {
  water: {
    title: 'Net-zero water strategies',
    match: /net.?zero|water strateg|water building|water.*aec/,
    lead: 'Most strategies fall into four groups. Start with demand, because it is the cheapest saving.',
    blocks: [
      '<h4>Four strategies</h4>',
      '<ol><li>Cut demand first: low-flow fixtures and efficient cooling.[w1]</li><li>Use other sources: rainwater and stormwater capture for non-potable use.[w2]</li><li>Reuse water on site: greywater for flushing and irrigation.[w1][w3]</li><li>Treat blackwater on site where local rules allow it.[w4]</li></ol>',
      '<p>For a bid, lead with the demand package and show the reuse options as phased add-ons.</p>'
    ],
    refs: ['w1', 'w2', 'w3', 'w4'],
    summary: 'Clients now expect a water strategy in net-zero bids. The cheapest gains come from cutting demand, then reusing water on site.',
    findings: ['Low-flow fixtures and efficient cooling cut potable demand first.[w1]', 'Rainwater and greywater can cover most toilet flushing and irrigation.[w2][w3]'],
    followups: [['Common client concerns in wastewater projects', 'concerns'], ['How can AI help monitor wastewater systems?', 'monitoring'], ['Greywater savings in Dutch offices?', 'weak']]
  },
  concerns: {
    title: 'Client concerns in wastewater projects',
    match: /concern|worr|client.*wastewater|wastewater.*client/,
    lead: 'Client concerns usually fall into technical, regulatory, operational and financial groups.',
    blocks: [
      '<table><tr><th>Concern</th><th>What clients worry about</th></tr><tr><td>Regulation</td><td>Meeting tighter discharge limits and avoiding fines.[c1]</td></tr><tr><td>Technology choice</td><td>Biological or chemical treatment for their influent.[c4]</td></tr><tr><td>Ageing assets</td><td>Equipment past its design life.[c2]</td></tr><tr><td>Operator skills</td><td>Finding and keeping trained staff.[c3]</td></tr><tr><td>Cost control</td><td>Overruns when many providers are involved.[c5]</td></tr></table>',
      '<p>In proposals, answer regulation and lifetime cost first. They decide most shortlists.</p>'
    ],
    refs: ['c1', 'c2', 'c3', 'c4', 'c5'],
    summary: 'Regulatory compliance and lifetime cost are the concerns that decide shortlists.',
    findings: ['Regulatory compliance and ageing equipment are the top client worries.[c1][c2]', 'Clients want help choosing biological or chemical treatment for their influent.[c4]'],
    followups: [['How can AI help monitor wastewater systems?', 'monitoring'], ['Net-zero water strategies for AEC projects', 'water']]
  },
  monitoring: {
    title: 'AI for wastewater monitoring',
    match: /monitor|predictive|ai.*wastewater|wastewater.*ai|aeration/,
    lead: 'AI helps most where plants already collect sensor data: predicting quality, tuning aeration and spotting faults early.',
    blocks: [
      '<ul><li>Predict effluent quality hours ahead, so operators act before a breach.[m1]</li><li>Tune aeration, the largest energy use in most plants. One vendor claims savings of up to 30%.[m2]</li><li>Test control changes on a digital twin before using them on the plant.[m3]</li></ul>',
      '<p>Start with one plant that has good data, and measure energy and compliance for six months before scaling.</p>'
    ],
    refs: ['m1', 'm2', 'm3'],
    summary: 'AI pays off where plants already have good sensor data. Start with one plant and measure.',
    findings: ['Predictive monitoring can reduce aeration energy by up to 30%.[m2]', 'Digital twins let teams test control changes safely.[m3]'],
    followups: [['Net-zero water strategies for AEC projects', 'water'], ['Common client concerns in wastewater projects', 'concerns']]
  },
  remedial: {
    title: 'PFAS remedial options',
    match: /remedia|pfas.*(option|treat)|compare.*option/,
    lead: 'Three options come up most for PFAS in groundwater. Here they are side by side.',
    blocks: [
      '<table><tr><th>Option</th><th>Cost</th><th>Time</th><th>Risk</th></tr><tr><td>Pump and treat (GAC)</td><td>High running cost</td><td>Decades</td><td>Well proven[r1]</td></tr><tr><td>In-situ colloidal carbon</td><td>Medium</td><td>Years</td><td>Long-term data still limited[r2]</td></tr><tr><td>Foam fractionation</td><td>Medium</td><td>Years</td><td>Less effective on short chains[r3]</td></tr></table>',
      '<p>For most sites, pair source control with in-situ carbon for the plume, and keep pump and treat as the fallback.</p>'
    ],
    refs: ['r1', 'r2', 'r3'],
    summary: 'Pump and treat is proven but slow; in-situ carbon is promising for plumes.',
    findings: ['Pump and treat with GAC remains the most used option.[r1]', 'Colloidal activated carbon shows promise for plume control.[r2]'],
    followups: [['Net-zero water strategies for AEC projects', 'water']]
  }
};

var DOCS0 = [
  { id: 'd1', name: 'Tender-brief-harbour.pdf', kind: 'pdf', pages: 48, status: 'Ready', cls: 'Confidential', added: 'Today' },
  { id: 'd2', name: 'Site-investigation-2025.pdf', kind: 'pdf', pages: 112, status: 'Ready', cls: 'Internal', added: 'Today' },
  { id: 'd3', name: 'PFAS-guidance-2026.pdf', kind: 'pdf', pages: 38, status: 'Ready', cls: 'Public', added: 'Today' },
  { id: 'd4', name: 'Site sampling SOP v3.docx', kind: 'docx', pages: 22, status: 'Ready', cls: 'Internal', added: 'Yesterday' },
  { id: 'd5', name: 'Budget-forecast-Q3.xlsx', kind: 'xlsx', pages: 4, status: 'Ready', cls: 'Confidential', added: '2 days ago' },
  { id: 'd6', name: 'Scanned-permit-1998.pdf', kind: 'pdf', pages: 16, status: 'Check scanned text', cls: 'Internal', added: 'Last week' }
];

var PROMPTS0 = [
  { id: 'p1', name: 'Monthly progress report', desc: 'Site notes in, standard client report out: progress, issues, next month.', fn: 'Reports', team: 'Remediation · NL', uses: '2.3k', starred: true, mine: false, myteam: true,
    fields: [['Project name', 'Harbour remediation, phase 2'], ['Reporting period', 'October 2026'], ['Key activities this month', 'Completed groundwater sampling at 12 wells. Two exceedances for PFOS. Excavation paused 3 days for rain.']],
    tpl: 'You are a project consultant writing the monthly progress report for {Project name}, covering {Reporting period}. Use these key activities: {Key activities this month} Structure: progress, issues and risks, next month. Flag every exceedance in a table.' },
  { id: 'p2', name: 'Regulatory change summary', desc: 'What changed, who it affects and what to do next, with page references.', fn: 'Regulations', team: 'Environment · Global', uses: '1.9k', starred: false, mine: false, myteam: false,
    fields: [['Regulation or guidance', 'PFAS guidance 2026'], ['Who reads this', 'Site teams']],
    tpl: 'Summarise the key changes in {Regulation or guidance} for {Who reads this}: what changed, who it affects, and what to do next. Give page references.' },
  { id: 'p3', name: 'Tender requirement reply', desc: 'Answers one RFP requirement with wording from past winning bids.', fn: 'Bids', team: 'Bids · UK', uses: '980', starred: false, mine: false, myteam: true,
    fields: [['Requirement', '4.2 Approach to PFAS sampling'], ['Word limit', '300']],
    tpl: 'Draft our answer to requirement {Requirement} in under {Word limit} words, in the house style, citing past bids.' },
  { id: 'p4', name: 'Executive summary', desc: 'A one-page summary for a client director: plain English, no jargon.', fn: 'Reports', team: 'Advisory · US', uses: '740', starred: false, mine: false, myteam: false,
    fields: [['Topic', 'Net-zero water options for the harbour office'], ['Reader', 'Client director']],
    tpl: 'Write a one-page executive summary on {Topic} for a {Reader}. Plain English, no jargon, three recommendations.' },
  { id: 'p5', name: 'Invoice query response', desc: 'Polite, firm reply to a client invoice query, with the facts table.', fn: 'Finance', team: 'Finance · Global', uses: '310', starred: false, mine: false, myteam: false,
    fields: [['Client', 'Port authority'], ['Query', 'Why is October 18% higher than September?']],
    tpl: 'Write a polite, firm reply to {Client} about this invoice query: {Query}. Include a facts table.' },
  { id: 'p6', name: 'Code review for Python', desc: 'Reviews a script for errors and explains fixes for non-developers.', fn: 'Engineering', team: 'Digital · IN', uses: '280', starred: false, mine: false, myteam: false,
    fields: [['What the script does', 'Reads data logger CSVs and flags exceedances']],
    tpl: 'Review this Python script that {What the script does}. List errors, explain fixes in plain words.' }
];

var ASSISTANTS0 = [
  { id: 'a1', name: 'Bid Writer – Remediation', desc: 'Drafts tender answers in our house style from past winning bids.', team: 'Bids · UK', owner: 'Harbour bids team', files: 48, vis: 'My team', conf: true, icon: 'edit', updated: '3 days ago',
    instructions: 'You write answers to tender requirements for remediation projects. Use the tone and structure of the winning bids in your knowledge. Quote page numbers for any fact.',
    knowledge: [['Winning bids 2022–2026 (SharePoint, 41 files)', 'Confidential'], ['Bid style guide v5.docx', 'Internal'], ['Standard CVs and certificates (6 files)', 'Internal']] },
  { id: 'a2', name: 'Jargon Buster', desc: 'Explains Arcadis and industry terms in plain words.', team: 'AI team · Global', owner: 'AI team', files: 6, vis: 'Everyone', conf: false, icon: 'book', updated: 'last week',
    instructions: 'Explain terms simply, with one example.', knowledge: [['Arcadis glossary.xlsx', 'Internal']] },
  { id: 'a3', name: 'HSE Incident Summariser', desc: 'Turns incident notes into the standard report and lessons learned.', team: 'HSE · Global', owner: 'HSE team', files: 6, vis: 'Everyone', conf: false, icon: 'shield', updated: '2 weeks ago', instructions: 'Turn incident notes into the standard HSE report. Always list immediate actions and lessons learned.', knowledge: [['HSE incident report template.docx', 'Internal'], ['Lessons learned 2025.xlsx', 'Internal']] },
  { id: 'a4', name: 'Contract Clause Checker', desc: 'Flags unusual liability, payment and IP clauses against our playbook.', team: 'Legal · NL', owner: 'Legal NL', files: 14, vis: 'My team', conf: true, icon: 'scale', updated: '5 days ago', instructions: '', knowledge: [['Contract playbook v3.pdf', 'Confidential']] },
  { id: 'a5', name: 'Python Helper', desc: 'Writes and explains scripts for data loggers and models.', team: 'Digital · IN', owner: 'Digital India', files: 0, vis: 'Everyone', conf: false, icon: 'code', updated: 'yesterday', instructions: '', knowledge: [] },
  { id: 'a6', name: 'Remediation Options Advisor', desc: 'Compares remedial technologies on cost, time, risk and carbon.', team: 'Environment · US', owner: 'Environment US', files: 22, vis: 'Everyone', conf: false, icon: 'layers', updated: 'last month', instructions: '', knowledge: [['Remediation technology matrix.xlsx', 'Internal']] }
];

var STARTERS = [
  { icon: 'chart', t: 'Draft a monthly progress report', d: 'Turn site notes into the standard report structure.', tag: 'Prompt', cat: 'Reports', go: 'prompt:p1' },
  { icon: 'scale', t: 'Summarise a regulatory change', d: 'What changed, who it affects, what to do next.', tag: 'Uses documents', cat: 'Regulations', go: 'prompt:p2' },
  { icon: 'file', t: 'Answer questions about a tender', d: 'Requirements, deadlines and scoring, with page links.', tag: 'Uses documents', cat: 'Bids', go: 'tender' },
  { icon: 'edit', t: 'Write an executive summary', d: 'One page a client director will actually read.', tag: 'Prompt', cat: 'Reports', go: 'prompt:p4' },
  { icon: 'list-checks', t: 'Compare remedial options', d: 'Side by side on cost, time, risk and carbon.', tag: 'Prompt', cat: 'Regulations', go: 'ask:Compare remedial options for PFAS in groundwater' },
  { icon: 'code', t: 'Write or explain code', d: 'Python and Excel help for data loggers and models.', tag: 'Prompt', cat: 'Code', go: 'prompt:p6' }
];

var MODELS = [
  { id: 'Auto', d: 'Picks the model for each question, from quick rewording to long documents.', cost: '€–€€', co2: 0.3, rec: true },
  { id: 'Fast', d: 'Drafting and rewording. Quickest. Runs on GPT-4o mini or Gemma.', cost: '€', co2: 0.1 },
  { id: 'Balanced', d: 'Most work, including documents. Runs on GPT-4o.', cost: '€€', co2: 0.4 },
  { id: 'Deep reasoning', d: 'Multi-step analysis and long documents. Slower. Runs on o1.', cost: '€€€€', co2: 2.1 }
];

/* ---------- State ---------- */
var KEY = 'agpt-proto-v1';
function freshState() {
  return {
    signedIn: false, accepted: false,
    model: 'Auto', depth: 'Medium', showCo2: true, keepHistory: true,
    pinned: ['a2', 'a1'],
    docs: JSON.parse(JSON.stringify(DOCS0)),
    prompts: JSON.parse(JSON.stringify(PROMPTS0)),
    assistants: JSON.parse(JSON.stringify(ASSISTANTS0)),
    folders: [{ id: 'f1', name: 'Harbour tender' }, { id: 'f2', name: 'Monthly reports' }],
    chats: [
      { id: 'c-old1', title: 'PFAS guidance summary', folder: null, when: 'Today', cls: 'Internal', web: true, files: [], arcadis: false, messages: [], snippet: 'Lower screening values for PFOS in groundwater mean some sites…' },
      { id: 'c-old2', title: 'Tender brief questions', folder: 'f1', when: 'Today', cls: 'Confidential', web: false, files: [], arcadis: false, messages: [], snippet: 'The brief asks for our PFAS treatment approach in section 4.2…' },
      { id: 'c-old3', title: 'Executive summary draft', folder: 'f2', when: 'Previous 7 days', cls: 'Internal', web: true, files: [], arcadis: false, messages: [], snippet: 'One page for the client director on the October results…' },
      { id: 'c-old4', title: 'Python script for data loggers', folder: null, when: 'Previous 7 days', cls: 'Internal', web: false, files: [], arcadis: false, messages: [], snippet: 'Reads the logger CSVs and flags exceedances above the limit…' },
      { id: 'c-old5', title: 'Compare remedial options', folder: 'f1', when: 'Previous 7 days', cls: 'Internal', web: true, files: [], arcadis: false, messages: [], snippet: 'Pump and treat, in-situ carbon and foam fractionation…' }
    ],
    drafts: [],
    co2: 38
  };
}
var S;
try { S = JSON.parse(localStorage.getItem(KEY)) || freshState(); } catch (e) { S = freshState(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage off: prototype still works */ } }

var ui = { pop: null, modal: null, drawer: null, composer: '', attach: [], warn: null, streaming: null, selDocs: {}, selChats: {}, chatQuery: '', chatFolder: null, docTab: 'All', promptTab: 'All', promptFn: 'All', asTab: 'Popular', asQuery: '', homeCat: 'All', settingsTab: 'General', slashIndex: 0, feedbackFor: null, offline: !navigator.onLine, uploads: [], askQ: [], askPage: null };

/* ---------- Helpers ---------- */
function chat(id) { return S.chats.find(function (c) { return c.id === id; }); }
function assistant(id) { return S.assistants.find(function (a) { return a.id === id; }); }
function prompt(id) { return S.prompts.find(function (p) { return p.id === id; }); }
function draft(id) { return S.drafts.find(function (d) { return d.id === id; }); }
function route() { var h = location.hash.replace(/^#\/?/, ''); return h ? h.split('/') : ['home']; }
function go(path) { if (location.hash === '#/' + path) render(); else location.hash = '#/' + path; }
function toast(msg, action, fn) {
  var warn = /offline|never|isn't part|not part|Remove|Pick at least|can't|Not a real/i.test(msg);
  var box = $('#toasts'); while (box.children.length >= 2) box.firstChild.remove();
  var el = document.createElement('div'); el.className = 'toast';
  el.innerHTML = I(warn ? 'info' : 'check-circle', 18, warn ? 'info' : 'ok') + '<span>' + msg + '</span>' + (action ? '<button>' + esc(action) + '</button>' : '') + '<button class="icon-btn" aria-label="Close" style="color:var(--gray-400)">' + I('x', 16) + '</button>';
  var btns = el.querySelectorAll('button');
  if (action) btns[0].onclick = function () { fn && fn(); el.remove(); };
  btns[btns.length - 1].onclick = function () { el.remove(); };
  $('#toasts').appendChild(el);
  var t = setTimeout(function () { el.remove(); }, action ? 6000 : 4000);
  el.onmouseenter = function () { clearTimeout(t); };
  el.onmouseleave = function () { t = setTimeout(function () { el.remove(); }, 2500); };
}
function chip(t, tone) { return '<span class="chip ' + (tone || '') + '">' + esc(t) + '</span>'; }
function sourcesLabel(c) {
  var parts = [];
  if (c && c.assistant) return 'Sources: ' + esc(assistant(c.assistant).name.split(' –')[0]) + ' files';
  var web = c ? c.web : true, files = c ? c.files.length : 0;
  files += ui.attach.length;
  if (web) parts.push('Web');
  if (files) parts.push(files + (files === 1 ? ' file' : ' files'));
  if (c && c.arcadis) parts.push('Arcadis');
  return parts.length ? 'Sources: ' + parts.join(' + ') : 'Sources: model only';
}
function citeHtml(s, refs) {
  return s.replace(/\[(\w\d)\]/g, function (_, k) { var n = refs.indexOf(k) + 1; return n ? '<button class="cite" data-act="cite" data-ref="' + k + '" aria-label="Source ' + n + ': ' + esc(REFS[k].title) + '">' + n + '</button>' : ''; });
}
function plain(s) { return s.replace(/\[(\w\d)\]/g, '').replace(/<[^>]+>/g, ''); }
function currentChat() { var r = route(); if (r[0] === 'chat' || r[0] === 'assistant-chat') return chat(r[1]); return null; }

/* ---------- Answers ---------- */
function topicFor(text) {
  var t = text.toLowerCase();
  if (/dutch|percentage|how much .*save|greywater savings/.test(t)) return 'weak';
  for (var k in TOPICS) if (TOPICS[k].match.test(t)) return k;
  return null;
}
function buildAnswer(c, text) {
  var t = text.toLowerCase();
  if (c.assistant) {
    if (c.assistant !== 'a1') return { kind: 'assistant', lead: 'I answer from my own files and instructions. Here is a first pass based on them.', blocks: ['<p>Ask me to shorten it, change the tone, or explain any term.</p>'], files: assistant(c.assistant).knowledge.length ? [[assistant(c.assistant).knowledge[0][0], 'Knowledge file · ' + assistant(c.assistant).knowledge[0][1]]] : null };
    if (/reference/.test(t)) return { kind: 'assistant', lead: 'Two projects fit the five-year rule: the 2024 harbour remediation (PFAS, groundwater) and the 2022 airfield clean-up (fuel and PFAS in soil).', blocks: ['<p>The 2021 canal project is just outside the window, so I left it out. Ask the client team to confirm both contacts are still willing to give a reference.</p>'], files: [['Harbour remediation bid 2024', 'Winning bids · p. 3'], ['Airfield clean-up bid 2022', 'Winning bids · p. 5']] };
    if (/iso|certif/.test(t)) return { kind: 'assistant', lead: 'Our ISO 14001 certificate is in the standard certificates pack. Attach it as appendix D and refer to it in section 2.', blocks: [], files: [['Standard CVs and certificates', 'ISO 14001 · valid to 2027']] };
    if (/shorten|200 words/.test(t)) return { kind: 'assistant', lead: 'Shorter version (180 words): we sample in stages, so the plan follows what we find. Teams use PFAS-free kit from day one, and we agree trigger values with the authority before the first round.', blocks: [], files: [['Bid style guide v5', 'Internal · section 4']] };
    return { kind: 'assistant', lead: 'Our approach starts with a staged site investigation, so the sampling plan follows what we find, not a fixed grid. Field teams use PFAS-free equipment from day one, as in our 2024 harbour bid.', blocks: ['<p>We then agree trigger values with the authority before the first round, so results lead straight to decisions. Every sample is logged with chain-of-custody in the field app.</p>'], files: [['Harbour remediation bid 2024', 'Winning bids · p. 18'], ['Bid style guide v5', 'Internal · section 2']] };
  }
  if (c.promptRun) {
    return { kind: 'files', lead: 'Here is the draft report.', blocks: ['<h4>Progress</h4><p>Groundwater sampling finished at all 12 wells on schedule. Excavation is 80% complete.</p>', '<h4>Issues and risks</h4><table><tr><th>Well</th><th>Result</th><th>Limit</th></tr><tr><td>MW-07</td><td>PFOS 0.21 µg/l</td><td>0.10 µg/l</td></tr><tr><td>MW-09</td><td>PFOS 0.14 µg/l</td><td>0.10 µg/l</td></tr></table><p>Rain paused excavation for 3 days; the programme still holds.</p>', '<h4>Next month</h4><p>Resample MW-07 and MW-09, and finish excavation in zone B.</p>'], files: [['Progress-report-September.docx', 'Last month · structure reused']] };
  }
  if (c.files.length && !c.web) {
    return { kind: 'files', lead: 'The documents say three things you need to know.', blocks: ['<ul><li>Submission deadline is 14 March, 12:00 CET, through the client portal only.</li><li>One PDF, at most 40 pages, excluding CVs and appendices.</li><li>You need an ISO 14001 certificate and two reference projects from the last five years.</li></ul>'], files: [['Tender-brief-harbour.pdf', 'p. 4, 10, 12']] };
  }
  var k = topicFor(t);
  if (k === 'weak' && c.web) return { kind: 'weak' };
  if (!c.web) return { kind: 'none', lead: 'Answering from general knowledge only, because no live sources are on. Treat this as a starting point.', blocks: ['<p>' + esc(generic(t)) + '</p>'] };
  if (!k) return { kind: 'demo' };
  var T = TOPICS[k];
  return { kind: 'web', topic: k, lead: T.lead, blocks: T.blocks.slice(), refs: T.refs.slice(), followups: T.followups };
}
function generic(t) {
  if (/remedia/.test(t)) return 'Common options are pump and treat, in-situ treatment and source removal. Compare them on cost, time and risk for your site.';
  return 'Turn on Web or attach files in the Sources pill for an answer with references you can check.';
}

/* ---------- Shell ---------- */
function sidebar(active) {
  var r = route();
  var pins = S.pinned.map(assistant).filter(Boolean);
  var groups = {};
  S.chats.filter(function (c) { return !c.assistant; }).forEach(function (c) { (groups[c.when] = groups[c.when] || []).push(c); });
  var cur = r[0] === 'chat' ? r[1] : null;
  var h = '<nav class="sidebar" aria-label="Main">' +
    '<div class="brand">' + window.LOGO + '<span>ArcadisGPT</span><button class="icon-btn" aria-label="Collapse sidebar" data-act="noop-collapse">' + I('panel', 20) + '</button></div>' +
    '<button class="btn btn-secondary" style="width:100%;margin-bottom:8px" data-act="new-chat">' + I('plus', 18) + 'New chat</button>' +
    '<button class="sb-search" data-act="search-chats">' + I('search', 16) + 'Search chats<kbd>Ctrl K</kbd></button>' +
    '<div style="height:8px"></div>';
  [['chats', 'message', 'Chats'], ['documents', 'file', 'Documents'], ['prompts', 'book', 'Prompts'], ['assistants', 'bot', 'Assistants']].forEach(function (n) {
    h += '<button class="nav-item ' + (active === n[0] ? 'active' : '') + '" data-go="' + n[0] + '">' + I(n[1], 20) + n[2] + '</button>';
  });
  if (pins.length) {
    h += '<div class="sb-group overline">Pinned assistants</div>';
    pins.forEach(function (a) { h += '<button class="sb-item ' + (r[0] === 'chat' && chat(r[1]) && chat(r[1]).assistant === a.id ? 'active' : '') + '" data-go="assistant/' + a.id + '">' + I('bot', 16) + '<span>' + esc(a.name) + '</span></button>'; });
  }
  h += '<div class="sb-group overline">Folders</div>';
  S.folders.forEach(function (f) { h += '<button class="sb-item" data-act="open-folder" data-id="' + f.id + '">' + I('folder', 16) + '<span>' + esc(f.name) + '</span></button>'; });
  ['Today', 'Previous 7 days'].forEach(function (g) {
    if (!groups[g]) return;
    h += '<div class="sb-group overline">' + g + '</div>';
    groups[g].slice(0, 5).forEach(function (c) { h += '<button class="sb-item ' + (cur === c.id ? 'active' : '') + '" data-go="chat/' + c.id + '"><span>' + esc(c.title) + '</span></button>'; });
  });
  h += '<button class="co2-card" data-act="co2" style="margin-top:auto">' + I('leaf', 20) + '<span class="grow"><span class="label12" style="display:block">' + S.co2.toFixed(0) + ' g CO2e this month</span><span class="caption">Your AI footprint</span></span>' + I('chevron-right', 16) + '</button>' +
    '<button class="user-row" data-act="user-menu" style="width:100%;text-align:left"><span class="avatar">PN</span><span class="grow"><span style="font:var(--label-14);display:block">Priya Nair</span><span class="caption">Project Consultant</span></span>' + I('more', 20) + '</button>' +
    '</nav>';
  return h;
}
function topbar(c, title, clsOver) {
  var cls = clsOver || (c ? c.cls : (ui.newCls || 'Internal'));
  return '<header class="topbar">' +
    '<button class="model-btn" data-act="model-pop" aria-haspopup="true">ArcadisGPT ' + chip(c && c.model ? c.model : S.model) + I('chevron-down', 16) + '</button>' +
    '<span class="title">' + esc(title || (c ? c.title : 'New chat')) + '</span>' +
    '<span class="grow"></span>' +
    '<span class="chip orange" title="Answers are scripted examples. No real AI is called.">Prototype</span>' +
    '<span class="class-pill ' + (cls === 'Confidential' ? 'conf' : '') + '">' + I('lock', 14) + cls + '</span>' +
    '<button class="icon-btn" aria-label="Share" data-act="share">' + I('share', 18) + '</button>' +
    '</header>';
}
function offlineBanner() { return ui.offline ? '<div class="banner offline">' + I('wifi-off', 18) + 'You are offline. Your message is kept and sends when you reconnect.</div>' : ''; }
function composer(c, placeholder) {
  var streaming = ui.streaming && c && ui.streaming.chatId === c.id;
  var cls = c ? c.cls : (ui.newCls || 'Internal');
  var noneLive = c ? (!c.web && !c.files.length && !ui.attach.length && !c.arcadis && !c.assistant) : false;
  var h = '<div class="composer-wrap">';
  if (ui.warn) {
    h += '<div class="warn-box" role="alert">' + I('alert', 20) + '<div class="grow"><div style="font:var(--label-14)">This looks like Confidential client data</div><div class="caption" style="color:var(--gray-700)">We spotted ' + esc(ui.warn.why) + '. This chat is ' + cls + '. Confidential data needs a Confidential chat, which keeps it away from web search and shared assistants. Restricted data is never allowed.</div></div></div>' +
      '<div class="row" style="width:760px;max-width:100%"><button class="btn btn-primary sm" data-act="warn-switch">' + I('lock', 16) + 'Switch chat to Confidential</button><button class="btn btn-secondary sm" data-act="warn-edit">Edit message</button><button class="btn btn-tertiary sm" data-act="warn-fp">This isn\'t confidential</button></div>';
  }
  h += '<div class="composer">';
  if (ui.attach.length) {
    h += '<div class="attach-row">' + ui.attach.map(function (a, i) { return '<span class="att-chip">' + I('file', 14) + esc(a.name) + ' <span class="caption">' + esc(a.size) + '</span><button class="icon-btn" style="width:20px;height:20px" aria-label="Remove ' + esc(a.name) + '" data-act="unattach" data-i="' + i + '">' + I('x', 12) + '</button></span>'; }).join('') + '</div>';
  }
  h += '<label class="sr" for="composer-input">Message</label><textarea id="composer-input" rows="1" placeholder="' + esc(placeholder || 'Ask anything, or type / for saved prompts') + '">' + esc(ui.composer) + '</textarea>' +
    '<div class="tools">' +
    '<button class="tool" aria-label="Attach files" data-act="attach">' + I('paperclip', 18) + '</button>' +
    '<button class="tool" data-act="prompts-quick">' + I('book', 18) + 'Prompts</button>' +
    '<button class="sources-pill ' + (noneLive ? 'none' : '') + '" data-act="sources-pop" aria-haspopup="true">' + I(c && c.assistant ? 'bot' : (c && !c.web && (c.files.length || ui.attach.length) ? 'file' : 'globe'), 16) + '<span>' + sourcesLabel(c || { web: !ui.newNoWeb, files: [], arcadis: false }) + '</span>' + I('chevron-down', 14) + '</button>' +
    '<button class="class-sel ' + (cls === 'Confidential' ? 'conf' : '') + '" data-act="class-pop" aria-haspopup="true">' + I('lock', 14) + cls + I('chevron-down', 14) + '</button>' +
    '<button class="tool" aria-label="Dictate" data-act="mic">' + I('mic', 18) + '</button>' +
    (streaming ? '<button class="send stop" aria-label="Stop generating" data-act="stop">' + I('stop', 16) + '</button>'
               : '<button class="send" aria-label="Send" data-act="send" ' + (ui.composer.trim() ? '' : 'disabled') + '>' + I('arrow-up', 18) + '</button>') +
    '</div></div>' +
    '<div class="disclaimer">' + (c && c.assistant ? 'Answers use this assistant\'s files only. ' : 'ArcadisGPT can make mistakes. ') + 'Check sources before you use an answer.</div></div>';
  return h;
}
function layout(active, mainHtml) {
  return '<div class="shell">' + sidebar(active) + '<main class="main" id="main">' + offlineBanner() + mainHtml + '</main></div>';
}

/* ---------- Sign in and first run ---------- */
function vSignin() {
  return '<div class="signin"><section class="hero">' +
    '<div class="row" style="gap:10px;font:600 16px/24px var(--font)">' + window.LOGO + 'ArcadisGPT</div>' +
    '<div style="margin-top:auto;margin-bottom:auto;max-width:520px"><h1 style="font:600 44px/52px var(--font);margin:0 0 16px">Your AI assistant for everyday Arcadis work</h1>' +
    '<p style="font:var(--body-16);color:var(--gray-600);margin:0 0 32px">Draft reports, question tender documents and reuse what colleagues have already built, on Arcadis\'s own AI platform.</p>' +
    [['shield', 'Private by design. Chats and files stay inside Arcadis.'], ['file', 'Works with your documents, with page-level sources.'], ['leaf', 'Shows the footprint of each answer, so lighter models are an easy choice.']].map(function (x) { return '<div class="row" style="gap:14px;margin-bottom:16px"><span class="ic-box">' + I(x[0], 18) + '</span><span style="font:var(--body-16)">' + x[1] + '</span></div>'; }).join('') +
    '</div><div class="caption">Prototype for a portfolio case study. All people, projects and numbers are fictional.</div></section>' +
    '<section class="form"><div style="width:380px" class="col"><h2 class="h20" style="margin:0 0 8px">Sign in</h2><p class="muted" style="margin:0 0 20px">Use your Arcadis account. There is no separate password.</p>' +
    '<button class="btn btn-primary" data-act="signin" id="signin-btn">' + I('log-in', 18) + 'Continue with Arcadis SSO</button>' +
    '<div style="margin-top:28px"><div style="font:var(--label-14)">No access yet?</div><p class="caption" style="color:var(--gray-600)">ArcadisGPT is open to all employees. If sign-in fails, request access and we add you to the right group.</p><button class="link" data-go="no-access">Request access</button></div>' +
    '<p class="caption" style="margin-top:20px">By continuing you agree to the Arcadis AI acceptable use policy.</p></div></section></div>';
}
function vNoAccess() {
  return '<div class="signin"><section class="form"><div style="width:440px;text-align:center" class="col"><span class="ic-box" style="margin:0 auto 16px;width:48px;height:48px">' + I('lock', 24) + '</span><h2 class="h20" style="margin:0 0 8px">You don\'t have access yet</h2><p class="muted">We sent your request to the AI team. Most requests are approved within one working day, and you\'ll get an email when it\'s done.</p><button class="btn btn-secondary" data-go="signin" style="margin-top:16px">' + I('chevron-left', 18) + 'Back to sign in</button></div></section></div>';
}
function mFirstRun() {
  return '<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="fr-t" style="width:560px">' +
    '<span class="ic-box" style="width:40px;height:40px;margin-bottom:16px">' + I('shield', 20) + '</span>' +
    '<h2 id="fr-t">Before you start: three things to know</h2><p class="muted" style="margin:8px 0 16px">ArcadisGPT is powerful, but you stay responsible for what leaves your desk.</p>' +
    [['Check the facts', 'Answers can be wrong or out of date. Sources show where each claim comes from, so open them before you rely on it.'], ['Mind the data class', 'Public and Internal data are fine. Confidential needs a Confidential chat. Never paste Restricted data.'], ['You own the output', 'Review and edit anything before it goes to a client or into a deliverable.']].map(function (x, i) { return '<div class="row" style="align-items:flex-start;gap:12px;background:var(--gray-50);border-radius:12px;padding:12px;margin-bottom:8px"><span class="chip orange" style="width:22px;justify-content:center;padding:0">' + (i + 1) + '</span><div><div style="font:var(--label-14)">' + x[0] + '</div><div class="caption" style="color:var(--gray-600)">' + x[1] + '</div></div></div>'; }).join('') +
    '<label class="row" style="margin:16px 0;cursor:pointer"><input type="checkbox" id="fr-ok"> I understand and will follow these points</label>' +
    '<div class="row"><button class="link" data-act="policy">' + I('external', 16) + ' Read the full AI policy</button><span class="grow"></span><button class="btn btn-primary" id="fr-start" data-act="accept" disabled>Start using ArcadisGPT</button></div>' +
    '</div></div>';
}

/* ---------- Home ---------- */
function vHome() {
  var cats = ['All', 'Reports', 'Bids', 'Documents', 'Regulations', 'Code'];
  var list = STARTERS.filter(function (s) { return ui.homeCat === 'All' || s.cat === ui.homeCat || (ui.homeCat === 'Documents' && s.tag === 'Uses documents'); });
  var h = topbar(null, 'New chat') + '<div class="page"><div style="width:760px;margin:0 auto;padding:72px 0 40px">' +
    '<h1 style="font:var(--heading-24);margin:0">Good morning, Priya</h1><p class="muted" style="margin:4px 0 20px">What are you working on today?</p>' +
    '<div class="home-comp">' + composer(null) + '</div>' +
    '<div class="row" style="flex-wrap:wrap;margin:20px 0 12px">' + cats.map(function (c) { return '<button class="pill ' + (ui.homeCat === c ? 'active' : '') + '" data-act="home-cat" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
    '<div class="grid3">' + list.map(function (s) { return '<button class="card click" data-act="starter" data-go2="' + esc(s.go) + '"><span class="ic-box">' + I(s.icon, 18) + '</span><span style="font:var(--label-14)">' + s.t + '</span><span class="caption" style="color:var(--gray-600)">' + s.d + '</span><span>' + chip(s.tag, s.tag === 'Uses documents' ? 'blue' : '') + '</span></button>'; }).join('') + '</div>' +
    '<div style="margin-top:24px" class="col" ><span class="overline" style="margin-bottom:8px">Try the demo questions</span><div class="followups">' +
    ['Net-zero water strategies for AEC projects', 'Common client concerns in wastewater projects', 'Greywater savings in Dutch offices?'].map(function (q) { return '<button class="fu" data-act="ask" data-q="' + esc(q) + '">' + esc(q) + I('arrow-right', 14) + '</button>'; }).join('') + '</div></div>' +
    '<div class="row" style="margin-top:24px;gap:16px"><span class="caption">New to AI at Arcadis?</span>' + [['users', 'AI Community'], ['sparkles', 'AI in Arcadis'], ['book', 'AI Training']].map(function (x) { return '<button class="link row" style="gap:4px;font:var(--label-12)" data-act="learn">' + I(x[0], 14) + x[1] + '</button>'; }).join('') + '</div>' +
    '</div></div>';
  return h;
}

/* ---------- Chat ---------- */
function msgHtml(c, m, i) {
  if (m.role === 'user') return '<div class="msg-user">' + (m.files && m.files.length ? m.files.map(function (f) { return '<div class="att">' + I('file', 14) + esc(f) + '</div>'; }).join(' ') + '<br>' : '') + esc(m.text) + '</div>';
  if (m.role === 'note') return '<div class="divider-note">' + esc(m.text) + '</div>';
  if (m.role === 'doc') {
    var d = draft(m.draftId); if (!d) return '';
    var open = d.flags.filter(function (f) { return !f.done; }).length;
    return '<div class="ai-head"><span class="avatar ai">' + window.LOGO + '</span><b>ArcadisGPT</b><span class="caption">Auto · 18 s</span></div>' +
      '<div class="ai-body"><p>' + (open ? 'Your draft is ready. ' + open + (open === 1 ? ' flag is' : ' flags are') + ' still open, so check before you send it.' : 'Your draft is ready, and every check has passed.') + '</p></div>' +
      '<div class="doc-card"><span class="thumb">' + I('file', 24) + '</span><div class="grow"><div style="font:var(--label-14)">' + esc(d.title) + '</div><div class="caption">' + esc(d.template) + ' · ' + d.refs.length + ' references · ' + (d.exported ? 'exported' : 'not exported yet') + '</div><div class="row" style="margin-top:6px">' + (open ? chip(open + (open === 1 ? ' flag open' : ' flags open'), 'amber') : chip('All checks passed', 'green')) + (d.exported ? chip('Exported to Word', 'green') : '') + '</div></div>' +
      '<button class="btn btn-secondary" data-go="draft/' + d.id + '">' + I('edit', 16) + 'Open draft</button><button class="btn btn-tertiary" data-act="export" data-id="' + d.id + '">' + I('download', 16) + (d.exported ? 'Export again' : 'Export') + '</button></div>' +
      (d.exported ? '<div class="followups"><button class="fu" data-act="ask" data-q="Make a one-page version of the draft">Make a one-page version' + I('arrow-right', 14) + '</button><button class="fu" data-act="ask" data-q="Write the cover email for the draft">Write the cover email' + I('arrow-right', 14) + '</button></div>' : '');
  }
  var a = m.answer, done = m.done, shown = m.shown;
  var name = c.assistant ? esc(assistant(c.assistant).name.split(' –')[0]) : 'ArcadisGPT';
  var meta = (c.assistant ? 'Assistant · ' : '') + (m.model || 'Auto') + (a.kind === 'web' ? ' · Web' : a.kind === 'files' ? ' · Files' : '') + (done ? ' · ' + m.secs + ' s' : ' · working…');
  var h = '<div class="ai-head"><span class="avatar ai">' + (c.assistant ? '<span class="ic-box" style="width:28px;height:28px">' + I(assistant(c.assistant).icon, 16) + '</span>' : window.LOGO) + '</span><b>' + name + '</b><span class="caption">' + meta + '</span></div><div class="ai-body">';
  if (a.kind === 'weak') {
    if (shown < 1) return h + '<div class="skel" style="width:70%"></div><div class="skel" style="width:50%"></div></div>';
    h += '<p>I couldn\'t find a reliable source for a Dutch office figure, so I haven\'t given a number.</p>' +
      '<div class="warn-box" style="width:auto">' + I('alert', 20) + '<div><div style="font:var(--label-14)">Only weak sources mention this</div><div class="caption" style="color:var(--gray-700)">Two vendor blogs (2015, 2017) and one forum post quote 30 to 50%. None says how it was measured.</div></div></div>' +
      '<div style="font:var(--label-14)">What would you like to do?</div><div class="col" style="gap:8px">' +
      [['shield', 'Search official and peer-reviewed sources only', 'Government, standards bodies and journals. May find less.', 'weak-official'], ['file', 'Use my files instead', 'Attach files and I\'ll search those.', 'attach'], ['message', 'Answer from general knowledge', 'No live sources. The answer will be labelled "No references".', 'weak-general']].map(function (o) { return '<button class="ref" data-act="' + o[3] + '"><span class="ic-box">' + I(o[0], 16) + '</span><span class="grow"><span class="t" style="display:block">' + o[1] + '</span><span class="m">' + o[2] + '</span></span>' + I('chevron-right', 16) + '</button>'; }).join('') + '</div></div>';
    return h;
  }
  if (a.kind === 'demo') {
    h += '<p>This prototype has scripted answers, so it can\'t answer that one. Try one of these to see the full flow:</p><div class="followups">' + ['Net-zero water strategies for AEC projects', 'Common client concerns in wastewater projects', 'How can AI help monitor wastewater systems?', 'Greywater savings in Dutch offices?'].map(function (q) { return '<button class="fu" data-act="ask" data-q="' + esc(q) + '">' + esc(q) + I('arrow-right', 14) + '</button>'; }).join('') + '</div></div>';
    return h;
  }
  var refs = a.refs || [];
  var parts = [a.lead].concat(a.blocks);
  var n = done ? parts.length : Math.min(shown, parts.length);
  for (var k = 0; k < n; k++) { var p = parts[k]; h += (p.charAt(0) === '<' ? citeHtml(p, refs) : '<p>' + citeHtml(esc(p), refs) + '</p>'); }
  if (!done) h += '<p class="caret"></p>';
  if (m.stopped) h += '<p class="caption">Stopped. The partial answer is kept.</p>';
  if (a.kind === 'none' && done) h += '<div>' + chip('No references', 'amber') + '</div>';
  h += '</div>';
  if (!done) return h;
  if (refs.length) {
    var sorted = refs.slice().sort(function (x, y) { var o = { Government: 0, 'Peer-reviewed': 1 }; return (o[REFS[x].type] != null ? o[REFS[x].type] : 2) - (o[REFS[y].type] != null ? o[REFS[y].type] : 2); });
    h += '<div class="refs"><div class="row"><span class="overline">References · ' + refs.length + '</span><span class="grow"></span><span class="caption">Official and peer-reviewed sources first</span></div>' +
      sorted.map(function (k) { var R = REFS[k], old = R.year <= 2020; return '<button class="ref ' + (old ? 'old' : '') + '" data-act="open-ref" data-ref="' + k + '"><span class="num">' + (refs.indexOf(k) + 1) + '</span><span class="grow"><span class="t" style="display:block">' + esc(R.title) + '</span><span class="m">' + esc(R.site) + ' · ' + R.year + (old ? '<span class="warn">' + I('clock', 12) + 'Older than 5 years: check before you use it</span>' : '') + '</span></span>' + chip(R.type, R.tone) + I('external', 16) + '</button>'; }).join('') + '</div>';
  }
  if (a.files) h += '<div class="src-cards">' + a.files.map(function (f) { return '<button class="src-card" data-act="open-file"><div class="row" style="gap:6px">' + I('file', 14, '') + '<span style="font:var(--label-14)">' + esc(f[0]) + '</span></div><div class="caption">' + esc(f[1]) + '</div></button>'; }).join('') + '</div>';
  var fb = m.fb;
  h += '<div class="actions">' +
    '<button class="icon-btn" aria-label="Copy" data-act="copy" data-i="' + i + '">' + I('copy', 18) + '</button>' +
    '<button class="icon-btn" aria-label="Regenerate" data-act="regen" data-i="' + i + '">' + I('refresh', 18) + '</button>' +
    '<button class="icon-btn ' + (fb === 'up' ? 'on' : '') + '" aria-label="Good answer" aria-pressed="' + (fb === 'up') + '" data-act="fb-up" data-i="' + i + '">' + I('thumbs-up', 18) + '</button>' +
    '<button class="icon-btn ' + (fb === 'down' ? 'on' : '') + '" aria-label="Bad answer" aria-pressed="' + (fb === 'down') + '" data-act="fb-down" data-i="' + i + '">' + I('thumbs-down', 18) + '</button>' +
    (a.kind === 'web' || a.kind === 'assistant' || a.kind === 'files' ? '<button class="btn btn-secondary sm" style="margin-left:8px" data-act="to-doc">' + I('file', 16) + 'Turn into a document</button>' : '') +
    (S.showCo2 ? '<span class="co2">' + I('leaf', 14) + '≈ ' + (m.co2 || 0.3) + ' g CO2e</span>' : '') + '</div>';
  if (ui.feedbackFor === c.id + ':' + i) h += feedbackBox(i);
  if (a.followups && i === c.messages.length - 1) h += '<div class="col" style="gap:8px"><span class="overline">Ask next</span><div class="followups">' + a.followups.map(function (f) { return '<button class="fu" data-act="ask" data-q="' + esc(f[0]) + '">' + esc(f[0]) + I('arrow-right', 14) + '</button>'; }).join('') + '</div></div>';
  return h;
}
function feedbackBox(i) {
  var reasons = ['Inaccurate', 'Outdated source', 'Not relevant', 'Missing source', 'Unsafe or biased', 'Too long'];
  return '<div class="card" style="box-shadow:var(--shadow-lg);width:440px" role="dialog" aria-label="Answer feedback"><div class="row"><b class="h16" style="font-size:14px">What went wrong?</b><span class="grow"></span><button class="icon-btn" aria-label="Close" data-act="fb-close">' + I('x', 16) + '</button></div>' +
    '<div class="row" style="flex-wrap:wrap">' + reasons.map(function (r) { return '<button class="pill fb-r ' + ((ui.fbReasons || []).indexOf(r) >= 0 ? 'active' : '') + '" data-act="fb-reason" data-v="' + r + '">' + r + '</button>'; }).join('') + '</div>' +
    '<textarea class="input" id="fb-text" placeholder="Tell us more (optional)"></textarea><label class="row caption" style="color:var(--gray-700)"><input type="checkbox" id="fb-share" checked> Share this chat with the AI team. Only this chat is shared.</label>' +
    '<div class="row" style="justify-content:flex-end"><button class="btn btn-tertiary sm" data-act="fb-close">Cancel</button><button class="btn btn-primary sm" data-act="fb-send" data-i="' + i + '">Send feedback</button></div></div>';
}
function threadHtml(c) {
  if (!c.messages.length) {
    if (c.assistant) return assistantIntro(c);
    return '<div class="empty"><h2 class="h24" style="margin:0">' + esc(c.title) + '</h2><p class="muted">This is a saved example chat. Ask something to continue it.</p></div>';
  }
  return (c.assistant ? assistantHeader(c) : '') + c.messages.map(function (m, i) { return msgHtml(c, m, i); }).join('');
}
function assistantHeader(c) {
  var a = assistant(c.assistant), pinned = S.pinned.indexOf(a.id) >= 0;
  return '<div class="card" style="flex-direction:row;align-items:center;gap:14px;background:var(--gray-25)"><span class="ic-box" style="width:44px;height:44px;border-radius:12px">' + I(a.icon, 22) + '</span><div class="grow"><div class="row"><b class="h16">' + esc(a.name) + '</b>' + chip(a.vis, 'blue') + '</div><div class="caption">' + esc(a.desc) + ' By ' + esc(a.owner) + ' · ' + a.files + ' files · updated ' + esc(a.updated) + '</div></div>' +
    '<button class="btn sm ' + (pinned ? 'btn-secondary' : 'btn-tertiary') + '" style="' + (pinned ? 'background:var(--orange-50);border-color:var(--orange-200);color:var(--orange-700)' : '') + '" data-act="pin" data-id="' + a.id + '" aria-pressed="' + pinned + '">' + I('pin', 14) + (pinned ? 'Pinned' : 'Pin') + '</button>' +
    '<button class="btn btn-secondary sm" data-act="about-assistant" data-id="' + a.id + '">' + I('info', 14) + 'About</button></div>';
}
function assistantIntro(c) {
  var a = assistant(c.assistant);
  return assistantHeader(c) + '<div class="ai-head"><span class="avatar ai"><span class="ic-box" style="width:28px;height:28px">' + I(a.icon, 16) + '</span></span><b>' + esc(a.name.split(' –')[0]) + '</b><span class="caption">Assistant</span></div>' +
    '<div class="ai-body"><p>Hi Priya. ' + (a.id === 'a1' ? 'Paste a requirement or attach the brief, and I\'ll draft an answer in the house style with page links to the bids I used.' : esc(a.desc)) + '</p></div>' +
    '<div class="followups">' + (a.id === 'a1' ? ['Draft our answer to requirement 4.2: approach to PFAS sampling.', 'Shorten my last answer to 200 words', 'Match the client\'s wording'] : ['What can you help with?']).map(function (q) { return '<button class="fu" data-act="ask" data-q="' + esc(q) + '">' + esc(q.length > 48 ? q.slice(0, 46) + '…' : q) + '</button>'; }).join('') + '</div>';
}
function vChat(c) {
  return topbar(c) + '<div class="chat-scroll" id="scroll"><div class="thread" id="thread">' + threadHtml(c) + '</div></div>' + composer(c, c.assistant ? 'Message ' + assistant(c.assistant).name.split(' –')[0] + '…' : null);
}
function refreshThread() {
  var c = currentChat(), th = $('#thread'); if (!c || !th) return;
  var sc = $('#scroll'), atBottom = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 80;
  th.innerHTML = threadHtml(c);
  if (atBottom) sc.scrollTop = sc.scrollHeight;
}

/* ---------- Sending and streaming ---------- */
function newChat(opts) {
  opts = opts || {};
  var c = { id: uid('c-'), title: opts.title || 'New chat', folder: null, when: 'Today', cls: opts.cls || ui.newCls || 'Internal', web: opts.web != null ? opts.web : !ui.newNoWeb, files: opts.files || [], arcadis: false, messages: [], assistant: opts.assistant || null, model: S.model, promptRun: !!opts.promptRun };
  if (c.cls === 'Confidential') c.web = false;
  S.chats.unshift(c); save(); return c;
}
var CONF_RE = /(confidential|€\s?\d|eur\s?\d|contract value|salary|passport|bsn)/i;
function send(text, opts) {
  opts = opts || {};
  text = (text || '').trim(); if (!text) return;
  var c = opts.chat || currentChat();
  if (ui.offline && !opts.answer) { ui.queued = { text: text, chatId: c ? c.id : null }; ui.composer = text; toast('You\'re offline. Your message is kept and sends when you reconnect.'); render(); return; }
  if (!c) { c = newChat({ title: text.length > 42 ? text.slice(0, 40) + '…' : text }); }
  if (!opts.skipCheck && CONF_RE.test(text) && c.cls !== 'Confidential') {
    var m = text.match(CONF_RE); ui.warn = { text: text, why: m[0].toLowerCase().indexOf('€') >= 0 || /eur|value/i.test(m[0]) ? 'a contract value' : '"' + m[0] + '"', chatId: c.id };
    ui.composer = text;
    if (route()[1] !== c.id) go('chat/' + c.id); else render();
    return;
  }
  if (c.title === 'New chat') c.title = text.length > 42 ? text.slice(0, 40) + '…' : text;
  var files = ui.attach.map(function (a) { return a.name; });
  if (files.length) { c.files = c.files.concat(files); if (!opts.keepWeb) {} }
  c.messages.push({ role: 'user', text: text, files: files });
  ui.attach = []; ui.composer = ''; ui.warn = null;
  var ans = opts.answer || buildAnswer(c, text);
  var mm = { role: 'ai', answer: ans, shown: 0, done: false, model: c.model || S.model, secs: 4 + Math.floor(Math.random() * 6), co2: (MODELS.find(function (x) { return x.id === (c.model || S.model); }) || MODELS[0]).co2 };
  c.messages.push(mm);
  save();
  if (route()[0] !== 'chat' || route()[1] !== c.id) go('chat/' + c.id); else render();
  stream(c, mm);
}
function stream(c, m) {
  if (ui.streaming) clearInterval(ui.streaming.timer);
  if (ui.offline) { m.done = true; m.stopped = true; save(); refreshThread(); return; }
  var total = m.answer.kind === 'weak' || m.answer.kind === 'demo' ? 1 : 1 + (m.answer.blocks || []).length;
  ui.streaming = { chatId: c.id, msg: m, timer: setInterval(function () {
    m.shown++;
    if (m.shown >= total + 1 || m.answer.kind === 'weak' && m.shown >= 2 || m.answer.kind === 'demo') { finish(c, m); return; }
    refreshThread();
  }, 650) };
  render();
}
function finish(c, m) {
  if (ui.streaming) clearInterval(ui.streaming.timer);
  ui.streaming = null; m.done = true; S.co2 += m.co2 || 0.3; save(); render();
  var sc = $('#scroll'); if (sc) sc.scrollTop = sc.scrollHeight;
}

/* ---------- Popovers ---------- */
function popAt(anchorSel, html, place) {
  var a = document.querySelector(anchorSel); if (!a) return '';
  var r = a.getBoundingClientRect();
  var style = place === 'above' ? 'left:' + r.left + 'px;bottom:' + (window.innerHeight - r.top + 8) + 'px' : 'left:' + r.left + 'px;top:' + (r.bottom + 8) + 'px';
  return '<div class="pop" style="position:fixed;' + style + '" role="dialog">' + html + '</div>';
}
function pModel() {
  var c = currentChat(), cur = c ? c.model : S.model;
  return '<div style="width:420px"><div class="h16" style="margin-bottom:8px">Model</div>' +
    MODELS.map(function (m) { return '<button class="menu-item ' + (cur === m.id ? 'sel' : '') + '" data-act="set-model" data-v="' + m.id + '" style="border:1px solid ' + (cur === m.id ? 'var(--orange-200)' : 'var(--gray-200)') + ';margin-bottom:6px"><span class="radio ' + (cur === m.id ? 'on' : '') + '"></span><span class="grow"><span class="row" style="font:var(--label-14)">' + m.id + (m.rec ? chip('Recommended', 'orange') : '') + '</span><span class="caption" style="color:var(--gray-600)">' + m.d + '</span></span><span style="text-align:right"><span class="label12" style="display:block">' + m.cost + '</span><span class="caption" style="color:var(--green-700)">' + (m.rec ? '~' : '') + m.co2 + ' g</span></span></button>'; }).join('') +
    '<div class="row" style="margin:12px 0 6px"><span style="font:var(--label-14)">Document depth</span><span title="Higher depth reads more of each document: better recall, slower, higher cost." class="muted">' + I('help', 16) + '</span></div>' +
    '<div class="seg">' + ['Low', 'Medium', 'High'].map(function (d) { return '<button class="' + (S.depth === d ? 'on' : '') + '" data-act="depth" data-v="' + d + '">' + d + '</button>'; }).join('') + '</div>' +
    '<p class="caption">' + ({ Low: 'Low reads the 10 most relevant pages of each file.', Medium: 'Medium reads the most relevant 30 pages of each file.', High: 'High reads every page. Slower and about 3× the footprint.' })[S.depth] + '</p>' +
    '<button class="menu-item" data-act="image-tool" style="border-top:1px solid var(--gray-200);border-radius:0;padding-top:12px">' + I('sparkles', 18) + '<span class="grow"><span style="font:var(--label-14);display:block">Create an image</span><span class="caption">Images are a task, not a model. Opens the image tool (DALL-E 3).</span></span>' + I('chevron-right', 16) + '</button></div>';
}
function pSources() {
  var c = currentChat(), conf = c ? c.cls === 'Confidential' : ui.newCls === 'Confidential';
  if (c && c.assistant) return '<div style="width:360px"><div class="h16">Sources</div><p class="caption">This assistant answers from its own ' + assistant(c.assistant).files + ' files. Start a normal chat to use the web.</p></div>';
  var web = c ? c.web : !ui.newNoWeb, files = (c ? c.files.length : 0) + ui.attach.length, arc = c ? c.arcadis : false;
  function opt(act, title, desc, on, dis, tag) { return '<button class="menu-item ' + (on && !dis ? 'sel' : '') + '" data-act="' + act + '" ' + (dis ? 'aria-disabled="true"' : '') + '><span class="check ' + (on ? (dis ? 'dis' : 'on') : '') + '">' + (on ? I('check', 12) : '') + '</span><span class="grow"><span class="row" style="font:var(--label-14);color:' + (dis ? 'var(--gray-500)' : 'var(--gray-900)') + '">' + title + (tag ? chip(tag, 'blue') : '') + '</span><span class="caption">' + desc + '</span></span></button>'; }
  return '<div style="width:400px"><div class="h16">Where should I look?</div><p class="caption" style="margin:2px 0 8px">Pick one or more. The answer lists what it used.</p>' +
    opt('noop', 'Model knowledge', 'General knowledge up to the model\'s cut-off date. Always on.', true, true) +
    opt(conf ? 'noop' : 'src-web', 'Web', conf ? 'Off in Confidential chats.' : 'Public sites, listed as references with publisher and year.', web && !conf, conf) +
    opt('src-files', 'My files', files ? files + (files === 1 ? ' file' : ' files') + ' in this chat' : 'Attach files to use them here.', files > 0, false) +
    opt('src-arc', 'Arcadis knowledge', 'Policies, templates and past bids you already have access to.', arc, false, 'Pilot') +
    '<div class="row caption" style="border-top:1px solid var(--gray-200);padding-top:10px;margin-top:6px">' + I('lock', 14) + 'Web turns off by itself when the chat is marked Confidential.</div></div>';
}
function pClass() {
  var c = currentChat(), cur = c ? c.cls : (ui.newCls || 'Internal');
  return '<div style="width:320px"><div class="h16" style="margin-bottom:6px">Data class for this chat</div>' + [['Public', 'Published reports, standards'], ['Internal', 'Internal procedures, non-client data'], ['Confidential', 'Client contracts, pricing. Web search off.'], ['Restricted', 'Personal data, security details. Never allowed.']].map(function (x) { return '<button class="menu-item ' + (cur === x[0] ? 'sel' : '') + '" data-act="set-class" data-v="' + x[0] + '"><span class="radio ' + (cur === x[0] ? 'on' : '') + '"></span><span><span style="font:var(--label-14);display:block">' + x[0] + '</span><span class="caption">' + x[1] + '</span></span></button>'; }).join('') + '</div>';
}
function pSlash() {
  var q = ui.composer.slice(1).toLowerCase();
  var list = S.prompts.filter(function (p) { return !q || p.name.toLowerCase().indexOf(q) >= 0 || p.fn.toLowerCase().indexOf(q) >= 0; }).slice(0, 5);
  ui.slashList = list;
  if (ui.slashIndex >= list.length) ui.slashIndex = 0;
  return '<div style="width:560px;padding:0"><div class="overline" style="padding:0 0 8px">Saved prompts' + (q ? ' matching "' + esc(q) + '"' : '') + '</div>' +
    (list.length ? list.map(function (p, i) { return '<button class="menu-item ' + (i === ui.slashIndex ? 'hl' : '') + '" data-act="slash-pick" data-id="' + p.id + '">' + I('book', 18) + '<span class="grow"><span style="font:var(--label-14);display:block">' + esc(p.name) + ' <span class="caption">/' + p.name.toLowerCase().split(' ')[0] + '</span></span><span class="caption">' + esc(p.desc) + '</span></span><span class="caption" style="text-align:right">' + esc(p.team) + '<br>' + p.uses + ' uses</span></button>'; }).join('') : '<p class="caption">No saved prompts match. Press Enter to send as a message.</p>') +
    '<div class="row caption" style="border-top:1px solid var(--gray-200);padding-top:8px;margin-top:4px">↑ ↓ to move · Enter to insert · Esc to close<span class="grow"></span><button class="link" style="font:var(--label-12)" data-go="prompts">Browse library</button></div></div>';
}
function pUser() {
  return '<div style="width:220px;padding:0">' + [['settings', 'Settings', 'go-settings'], ['refresh', 'Reset the demo', 'reset'], ['logout', 'Sign out', 'signout']].map(function (x) { return '<button class="menu-item" data-act="' + x[2] + '">' + I(x[0], 18) + '<span style="font:var(--label-14)">' + x[1] + '</span></button>'; }).join('') + '</div>';
}

/* ---------- Modals and drawers ---------- */
function mCo2() {
  var weeks = [8, 14, 9, 7];
  return '<div class="scrim" data-act="close-layer"><div class="modal" role="dialog" aria-modal="true" aria-label="Your AI footprint" style="width:720px" data-stop>' +
    '<div class="row">' + I('leaf', 20, '') + '<h2 class="grow">Your AI footprint · November</h2><button class="icon-btn" aria-label="Close" data-act="close-layer">' + I('x', 18) + '</button></div>' +
    '<div class="row" style="align-items:stretch;gap:16px;margin-top:16px"><div class="card" style="background:var(--green-50);border:0;width:240px"><div style="font:600 40px/48px var(--font);color:var(--green-700)">' + S.co2.toFixed(0) + ' g</div><div style="font:var(--label-14)">CO2e from 89 answers</div><div class="caption">About the same as charging a phone 4 times.</div></div>' +
    '<div class="grow"><div class="caption">By week</div><div class="row" style="align-items:flex-end;height:120px;gap:24px;padding:8px 16px">' + weeks.map(function (w, i) { return '<div class="col" style="align-items:center;gap:4px;flex:1"><span class="caption">' + w + ' g</span><span style="width:40px;height:' + w * 6 + 'px;background:var(--green-700);border-radius:4px 4px 0 0"></span><span class="caption">Week ' + (i + 1) + '</span></div>'; }).join('') + '</div></div></div>' +
    '<div class="caption" style="margin-top:12px">By model</div>' + [['Fast', 12, 1.2], ['Balanced', 74, 29.6], ['Deep reasoning', 3, 7.2]].map(function (x) { return '<div class="row" style="margin:8px 0"><span style="width:120px;font:var(--label-14)">' + x[0] + '</span><span class="caption" style="width:80px">' + x[1] + ' answers</span><span class="progress grow"><i style="width:' + x[2] * 3 + '%;background:var(--green-700)"></i></span><span style="width:60px;text-align:right">' + x[2] + ' g</span></div>'; }).join('') +
    '<div class="row" style="background:var(--gray-50);border-radius:12px;padding:12px;margin-top:12px"><span class="grow"><span style="font:var(--label-14);display:block">Show the footprint under each answer</span><span class="caption">Auto already picks a lighter model for rewording.</span></span><button class="toggle ' + (S.showCo2 ? 'on' : '') + '" role="switch" aria-checked="' + S.showCo2 + '" aria-label="Show footprint under answers" data-act="toggle-co2"></button></div>' +
    '<p class="caption">Estimates use each model\'s energy per token and the data centre region. Numbers in this prototype are illustrative.</p></div></div>';
}
function mTask() {
  var sel = S.docs.filter(function (d) { return ui.selDocs[d.id]; });
  var t = ui.task || 'ask';
  return '<div class="scrim" data-act="close-layer"><div class="modal" role="dialog" aria-modal="true" aria-label="Choose a task" style="width:680px" data-stop>' +
    '<div class="row"><h2 class="grow">What do you want to do with ' + sel.length + (sel.length === 1 ? ' document' : ' documents') + '?</h2><button class="icon-btn" aria-label="Close" data-act="close-layer">' + I('x', 18) + '</button></div>' +
    '<div class="row" style="flex-wrap:wrap;margin:12px 0 16px">' + sel.map(function (d) { return '<span class="att-chip">' + I('file', 14) + esc(d.name) + '</span>'; }).join('') + '</div>' +
    '<div class="grid2">' + [['ask', 'message', 'Ask questions', 'Chat with the files. Every answer links to the page it comes from.'], ['eval', 'list-checks', 'Evaluate content', 'Check the files against a brief, checklist or scoring criteria.'], ['outline', 'layers', 'Outline and check compliance', 'Build a response outline and check it covers every requirement.'], ['sum', 'file', 'Summarise', 'A one-page summary of each file, with key dates and numbers.']].map(function (x) { return '<button class="opt-card ' + (t === x[0] ? 'sel' : '') + '" data-act="pick-task" data-v="' + x[0] + '"><span class="ic-box">' + I(x[1], 18) + '</span><span style="font:var(--label-14)">' + x[2] + '</span><span class="caption" style="color:var(--gray-600)">' + x[3] + '</span></button>'; }).join('') + '</div>' +
    '<div class="row" style="justify-content:flex-end;margin-top:20px"><button class="btn btn-secondary" data-act="close-layer">Cancel</button><button class="btn btn-primary" data-act="run-task">' + I('arrow-right', 18) + 'Continue</button></div></div></div>';
}
function dPrompt(p) {
  var vals = ui.promptVals || {};
  var preview = esc(p.tpl).replace(/\{([^}]+)\}/g, function (_, k) { var f = p.fields.find(function (x) { return x[0] === k; }); return '<b style="color:var(--orange-700)">' + esc(vals[k] != null ? vals[k] : (f ? f[1] : k)) + '</b>'; });
  return '<div class="scrim" data-act="close-layer"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="' + esc(p.name) + '">' +
    '<div class="d-head"><div class="grow"><div class="h20">' + esc(p.name) + '</div><div class="row" style="margin-top:4px">' + chip(p.team) + chip(p.uses + ' uses') + chip('Updated 3 weeks ago') + '</div></div><button class="icon-btn" aria-label="Close" data-act="close-layer">' + I('x', 18) + '</button></div>' +
    '<div class="d-body">' + p.fields.map(function (f, i) { var v = vals[f[0]] != null ? vals[f[0]] : f[1]; return '<div class="field"><label for="pf' + i + '">' + esc(f[0]) + '</label>' + (v.length > 60 ? '<textarea class="input pf" id="pf' + i + '" data-k="' + esc(f[0]) + '">' + esc(v) + '</textarea>' : '<input class="input pf" id="pf' + i + '" data-k="' + esc(f[0]) + '" value="' + esc(v) + '">') + '</div>'; }).join('') +
    '<div class="card" style="background:var(--gray-50);border:0"><span class="overline">Prompt preview</span><div id="pprev" style="font:var(--body-14);color:var(--gray-700)">' + preview + '</div></div></div>' +
    '<div class="d-foot"><span class="grow"></span><button class="btn btn-secondary" data-act="save-prompt" data-id="' + p.id + '">Save as my copy</button><button class="btn btn-primary" data-act="run-prompt" data-id="' + p.id + '">' + I('arrow-right', 18) + 'Run prompt</button></div></aside>';
}
function dDocBuilder() {
  var c = currentChat(); var b = ui.builder;
  var answers = c.messages.map(function (m, i) { return { m: m, i: i }; }).filter(function (x) { return x.m.role === 'ai' && x.m.done && (x.m.answer.kind === 'web' || x.m.answer.kind === 'assistant' || x.m.answer.kind === 'files'); });
  return '<div class="scrim" data-act="close-layer"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Turn into a document">' +
    '<div class="d-head">' + I('file', 20, '') + '<div class="h20 grow">Turn into a document</div><button class="icon-btn" aria-label="Close" data-act="close-layer">' + I('x', 18) + '</button></div><div class="d-body">' +
    '<span class="overline">Template</span><div class="row" style="align-items:stretch">' + [['Client memo', '2–4 pages'], ['Bid section', 'Arcadis bid template'], ['Technical note', 'Methods and data']].map(function (t) { return '<button class="opt-card grow ' + (b.template === t[0] ? 'sel' : '') + '" data-act="b-template" data-v="' + t[0] + '"><span style="font:var(--label-14)">' + t[0] + '</span><span class="caption">' + t[1] + '</span></button>'; }).join('') + '</div>' +
    '<span class="overline">Include from this chat</span><div class="col" style="gap:2px">' + answers.map(function (x) { var on = b.include[x.i] !== false; var title = x.m.answer.topic ? TOPICS[x.m.answer.topic].title : (c.messages[x.i - 1] ? c.messages[x.i - 1].text : 'Answer'); return '<button class="menu-item" data-act="b-inc" data-i="' + x.i + '"><span class="check ' + (on ? 'on' : '') + '">' + (on ? I('check', 12) : '') + '</span><span><span style="font:var(--label-14);display:block">' + esc(title.length > 60 ? title.slice(0, 58) + '…' : title) + '</span><span class="caption">' + ((x.m.answer.refs || []).length || (x.m.answer.files || []).length) + ' references</span></span></button>'; }).join('') + '</div>' +
    '<span class="overline">Sections · use the arrows to reorder</span><div class="col" style="gap:6px">' + b.sections.map(function (s, i) { return '<div class="row" style="border:1px solid var(--gray-200);border-radius:8px;padding:6px 8px 6px 12px"><span class="grow">' + (i + 1) + '  ' + esc(s) + '</span><button class="icon-btn" aria-label="Move up" data-act="b-up" data-i="' + i + '" ' + (i ? '' : 'disabled') + '>' + I('arrow-up', 14) + '</button><button class="icon-btn" aria-label="Remove section" data-act="b-del" data-i="' + i + '">' + I('x', 14) + '</button></div>'; }).join('') +
    '<button class="link row" style="gap:6px" data-act="b-add">' + I('plus', 14) + 'Add a section</button></div>' +
    '<span class="overline">References</span><div class="seg">' + ['Numbered footnotes', 'Inline links'].map(function (r) { return '<button class="' + (b.refs === r ? 'on' : '') + '" data-act="b-refs" data-v="' + r + '">' + r + '</button>'; }).join('') + '</div></div>' +
    '<div class="d-foot"><span class="caption row" style="gap:4px">' + I('clock', 14) + 'About 20 s · ≈ 0.6 g CO2e</span><span class="grow"></span><button class="btn btn-tertiary" data-act="close-layer">Cancel</button><button class="btn btn-primary" data-act="create-draft">' + I('sparkles', 18) + 'Create draft</button></div></aside>';
}
function dAbout(a) {
  return '<div class="scrim" data-act="close-layer"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="About ' + esc(a.name) + '"><div class="d-head"><div class="h20 grow">' + esc(a.name) + '</div><button class="icon-btn" aria-label="Close" data-act="close-layer">' + I('x', 18) + '</button></div><div class="d-body">' +
    '<div><span class="overline">Owner</span><p style="margin:4px 0">' + esc(a.owner) + ' · ' + esc(a.team) + '</p></div><div><span class="overline">Instructions</span><p style="margin:4px 0;color:var(--gray-700)">' + esc(a.instructions || 'Not shared by the owner.') + '</p></div>' +
    '<div><span class="overline">Knowledge</span>' + (a.knowledge.length ? a.knowledge.map(function (k) { return '<div class="row" style="padding:8px 0;border-bottom:1px solid var(--gray-200)">' + I('file', 16) + '<span class="grow">' + esc(k[0]) + '</span>' + chip(k[1], k[1] === 'Confidential' ? 'red' : '') + '</div>'; }).join('') : '<p class="caption">No files.</p>') + '</div></div>' +
    '<div class="d-foot"><span class="caption grow">' + (a.mine ? 'You own this assistant.' : 'Only the owner can edit it.') + '</span>' + (a.mine ? '<button class="btn btn-secondary" data-go="assistants/new/' + a.id + '">' + I('edit', 16) + 'Edit</button>' : '') + '</div></aside>';
}

/* ---------- Documents ---------- */
function clsChip(cls) { return chip(cls, cls === 'Confidential' ? 'red' : cls === 'Public' ? 'green' : ''); }
function vDocuments() {
  var tabs = ['All', 'Drafts', 'Recent', 'Shared with me'];
  var h = topbar(null, 'Documents') + '<div class="page"><div class="page-inner">' +
    '<div class="page-head"><div class="grow"><h1>Documents</h1><p>Upload files once, then ask, evaluate or summarise them. Drafts you build in a chat live here too.</p></div><button class="btn btn-primary" data-act="upload">' + I('upload', 18) + 'Upload files</button></div>' +
    '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button class="tab ' + (ui.docTab === t ? 'active' : '') + '" role="tab" aria-selected="' + (ui.docTab === t) + '" data-act="doc-tab" data-v="' + t + '">' + t + (t === 'Drafts' && S.drafts.length ? ' · ' + S.drafts.length : '') + '</button>'; }).join('') + '</div>';
  if (ui.docTab === 'Drafts') {
    h += S.drafts.length ? '<table class="table"><tr><th>Draft</th><th>Template</th><th>Checks</th><th>From chat</th><th></th></tr>' + S.drafts.map(function (d) { var open = d.flags.filter(function (f) { return !f.done; }).length; var c = chat(d.chatId); return '<tr><td><b style="font-weight:500">' + esc(d.title) + '</b></td><td>' + esc(d.template) + '</td><td>' + (open ? chip(open + ' open', 'amber') : chip('All passed', 'green')) + (d.exported ? ' ' + chip('Exported', 'green') : '') + '</td><td>' + (c ? '<button class="link" data-go="chat/' + c.id + '">' + esc(c.title) + '</button>' : '–') + '</td><td style="text-align:right"><button class="btn btn-secondary sm" data-go="draft/' + d.id + '">Open</button></td></tr>'; }).join('') + '</table>'
      : '<div class="empty" style="padding-top:40px"><span class="ic-box" style="width:44px;height:44px">' + I('file', 22) + '</span><b>No drafts yet</b><p class="muted" style="max-width:420px;text-align:center">Under any answer with sources, choose "Turn into a document". The draft and its checks show up here.</p><button class="btn btn-secondary" data-act="ask" data-q="Net-zero water strategies for AEC projects">Try it with a demo question</button></div>';
    return h + '</div></div>';
  }
  h += '<div class="dropzone" id="dropzone" data-act="upload">' + I('upload', 22) + '<b style="font-weight:500">Drop files here or click to upload</b><span class="caption">PDF, Word, Excel and PowerPoint, up to 200 MB each. Scanned PDFs are read with text recognition.</span></div>';
  h += ui.uploads.map(function (u) { return '<div class="card" style="flex-direction:row;align-items:center;margin-top:12px">' + I(u.error ? 'x-circle' : 'file', 18) + '<div class="grow"><div style="font:var(--label-14)">' + esc(u.name) + '</div>' + (u.error ? '<div class="caption" style="color:var(--red-700)">' + esc(u.error) + '</div>' : '<div class="progress" style="margin-top:6px"><i style="width:' + u.p + '%"></i></div><div class="caption">Reading pages… ' + u.p + '%</div>') + '</div>' + (u.error ? '<button class="btn btn-tertiary sm" data-act="dismiss-upload" data-id="' + u.id + '">Dismiss</button>' : '') + '</div>'; }).join('');
  var n = Object.keys(ui.selDocs).filter(function (k) { return ui.selDocs[k]; }).length;
  h += '<div class="row" style="margin:20px 0 12px"><span class="overline grow">' + S.docs.length + ' files</span>' + (n ? '<span class="caption">' + n + ' selected</span><button class="btn btn-tertiary sm" data-act="clear-docs">Clear</button><button class="btn btn-primary sm" data-act="choose-task">' + I('sparkles', 16) + 'Use ' + n + (n === 1 ? ' file' : ' files') + '</button>' : '<span class="caption">Select files to ask, evaluate or summarise them</span>') + '</div>';
  var docs = ui.docTab === 'Shared with me' ? S.docs.filter(function (d) { return d.id === 'd4'; }) : S.docs;
  h += '<table class="table"><tr><th style="width:40px"></th><th>Name</th><th>Pages</th><th>Data class</th><th>Status</th><th>Added</th></tr>' + docs.map(function (d) { var on = !!ui.selDocs[d.id]; return '<tr class="' + (on ? 'sel' : '') + '"><td><button class="check ' + (on ? 'on' : '') + '" role="checkbox" aria-checked="' + on + '" aria-label="Select ' + esc(d.name) + '" data-act="sel-doc" data-id="' + d.id + '">' + (on ? I('check', 12) : '') + '</button></td><td><span class="row">' + I('file', 16) + esc(d.name) + '</span></td><td>' + d.pages + '</td><td>' + clsChip(d.cls) + '</td><td>' + (d.status === 'Ready' ? chip('Ready', 'green') : chip(d.status, 'amber')) + '</td><td class="caption">' + esc(d.added) + '</td></tr>'; }).join('') + '</table>';
  return h + '</div></div>';
}
function vAsk() {
  var sel = S.docs.filter(function (d) { return ui.selDocs[d.id]; }); if (!sel.length) sel = [S.docs[0]];
  var page = ui.askPage;
  var h = topbar(null, 'Ask your documents', sel.some(function (d) { return d.cls === 'Confidential'; }) ? 'Confidential' : 'Internal') + '<div class="split"><div class="left"><div class="row" style="padding:12px 24px;border-bottom:1px solid var(--gray-200);flex-wrap:wrap"><button class="icon-btn" aria-label="Back to documents" data-go="documents">' + I('chevron-left', 18) + '</button>' + sel.map(function (d) { return '<span class="att-chip">' + I('file', 14) + esc(d.name) + '</span>'; }).join('') + '</div>' +
    '<div class="chat-scroll"><div class="thread" style="width:auto;max-width:none;padding:24px">';
  if (!ui.askQ.length) h += '<div class="col" style="gap:8px"><b class="h16">Ask about ' + (sel.length === 1 ? 'this file' : 'these files') + '</b><p class="muted" style="margin:0">Every answer links to the page it comes from. Click a link to see the page on the right.</p><div class="followups">' + ['What is the submission deadline?', 'Which certificates do we need?', 'How is the bid scored?'].map(function (q) { return '<button class="fu" data-act="ask-doc" data-q="' + q + '">' + q + '</button>'; }).join('') + '</div></div>';
  h += ui.askQ.map(function (x) { return '<div class="msg-user">' + esc(x.q) + '</div><div class="ai-head"><span class="avatar ai">' + window.LOGO + '</span><b>ArcadisGPT</b><span class="caption">Auto · Files · 3 s</span></div><div class="ai-body"><p>' + x.a + ' <button class="cite" data-act="show-page" data-p="' + x.p + '" aria-label="Show page ' + x.p + '">p. ' + x.p + '</button></p></div>'; }).join('');
  h += '</div></div><div class="composer-wrap"><div class="composer"><label class="sr" for="ask-input">Question</label><textarea id="ask-input" rows="1" placeholder="Ask about ' + (sel.length === 1 ? 'this file' : 'these files') + '…"></textarea><div class="tools"><span class="sources-pill">' + I('file', 16) + 'Sources: ' + sel.length + (sel.length === 1 ? ' file' : ' files') + '</span><span class="grow"></span><button class="send" aria-label="Ask" data-act="ask-doc-send">' + I('arrow-up', 18) + '</button></div></div></div></div>' +
    '<div class="right"><div class="row" style="padding:12px 24px;border-bottom:1px solid var(--gray-200);background:#fff"><b style="font-weight:500" class="grow">' + esc(sel[0].name) + '</b><span class="caption">' + (page ? 'Page ' + page + ' of ' + sel[0].pages : sel[0].pages + ' pages') + '</span></div><div class="viewer"><div class="paper">' +
    '<div class="caption">' + esc(sel[0].name) + (page ? ' · page ' + page : '') + '</div>' + '<div class="line" style="width:60%;height:14px"></div><div class="line"></div><div class="line" style="width:92%"></div>' +
    (page ? '<div class="mark">' + esc(({ 4: 'Tenders must be submitted through the client portal by 14 March, 12:00 CET. Late tenders will not be considered.', 10: 'The tenderer shall hold a valid ISO 14001 certificate and provide two reference projects completed within the last five years.', 12: 'Quality 60%, price 30%, sustainability 10%. Quality is scored on approach, team and risk management.' })[page] || '') + '</div>' : '<div class="line" style="width:80%"></div>') +
    '<div class="line"></div><div class="line" style="width:70%"></div><div class="line"></div><div class="line" style="width:85%"></div><div class="line" style="width:40%"></div></div></div></div></div>';
  return h;
}
var ASK_A = [[/deadline|due|when/i, 'Submit through the client portal by <b>14 March, 12:00 CET</b>. Late tenders are not considered.', 4], [/certif|iso|reference/i, 'You need a valid <b>ISO 14001</b> certificate and <b>two reference projects</b> from the last five years.', 10], [/score|scoring|weight|criteria/i, 'Quality 60%, price 30%, sustainability 10%. Quality covers approach, team and risk management.', 12]];
function askDoc(q) {
  q = (q || '').trim(); if (!q) return;
  var hit = ASK_A.find(function (x) { return x[0].test(q); });
  ui.askQ.push(hit ? { q: q, a: hit[1], p: hit[2] } : { q: q, a: 'The prototype only knows three things about this brief: the deadline, the certificates and the scoring. Try asking about one of those.', p: 4 });
  ui.askPage = ui.askQ[ui.askQ.length - 1].p; render();
}
function vEval() {
  var rows = [['Approach to PFAS sampling', 'Covered', 'Section 3.1, p. 8'], ['Health and safety plan', 'Covered', 'Appendix C'], ['Two reference projects (last 5 years)', 'Partly', 'Only one is from the last five years'], ['ISO 14001 certificate', 'Missing', 'Not found in the files'], ['Programme and milestones', 'Covered', 'Section 5, p. 21']];
  return topbar(null, 'Evaluate content') + '<div class="page"><div class="page-inner"><div class="page-head"><button class="icon-btn" aria-label="Back" data-go="documents">' + I('chevron-left', 18) + '</button><div class="grow"><h1>Check against the tender brief</h1><p>5 requirements from Tender-brief-harbour.pdf checked against your draft response.</p></div><button class="btn btn-secondary" data-act="export-eval">' + I('download', 16) + 'Export table</button></div>' +
    '<div class="row" style="margin-bottom:16px">' + chip('3 covered', 'green') + chip('1 partly', 'amber') + chip('1 missing', 'red') + '</div>' +
    '<table class="table"><tr><th>Requirement</th><th>Result</th><th>Evidence</th><th></th></tr>' + rows.map(function (r) { return '<tr class="' + (r[1] === 'Missing' ? 'miss' : '') + '"><td>' + r[0] + '</td><td>' + chip(r[1], r[1] === 'Covered' ? 'green' : r[1] === 'Partly' ? 'amber' : 'red') + '</td><td class="caption" style="color:var(--gray-700)">' + r[2] + '</td><td style="text-align:right">' + (r[1] !== 'Covered' ? '<button class="btn btn-tertiary sm" data-act="fix-req" data-q="' + esc(r[0]) + '">Draft a fix</button>' : '') + '</td></tr>'; }).join('') + '</table>' +
    '<p class="caption" style="margin-top:12px">Results are a first pass. Open the evidence before you rely on a "Covered".</p></div></div>';
}

/* ---------- Prompts ---------- */
function vPrompts() {
  var tabs = ['All', 'Starred', 'My team', 'Mine'], fns = ['All', 'Reports', 'Bids', 'Regulations', 'Finance', 'Engineering'];
  var list = S.prompts.filter(function (p) { return (ui.promptTab === 'All' || (ui.promptTab === 'Starred' && p.starred) || (ui.promptTab === 'My team' && p.myteam) || (ui.promptTab === 'Mine' && p.mine)) && (ui.promptFn === 'All' || p.fn === ui.promptFn); });
  return topbar(null, 'Prompts') + '<div class="page"><div class="page-inner"><div class="page-head"><div class="grow"><h1>Prompt library</h1><p>Prompts colleagues already use. Fill in the blanks and run, or type / in any chat.</p></div><button class="btn btn-secondary" data-act="new-prompt">' + I('plus', 18) + 'New prompt</button></div>' +
    '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button class="tab ' + (ui.promptTab === t ? 'active' : '') + '" role="tab" aria-selected="' + (ui.promptTab === t) + '" data-act="prompt-tab" data-v="' + t + '">' + t + '</button>'; }).join('') + '</div>' +
    '<div class="row" style="flex-wrap:wrap;margin-bottom:16px">' + fns.map(function (f) { return '<button class="pill ' + (ui.promptFn === f ? 'active' : '') + '" data-act="prompt-fn" data-v="' + f + '">' + f + '</button>'; }).join('') + '</div>' +
    (list.length ? '<div class="grid3">' + list.map(function (p) { return '<div class="card click" data-act="open-prompt" data-id="' + p.id + '" role="button" tabindex="0"><div class="row"><span class="ic-box">' + I('book', 18) + '</span><span class="grow"></span><button class="icon-btn ' + (p.starred ? 'on' : '') + '" aria-label="' + (p.starred ? 'Unstar' : 'Star') + ' ' + esc(p.name) + '" aria-pressed="' + p.starred + '" data-act="star" data-id="' + p.id + '" style="color:' + (p.starred ? 'var(--orange-600)' : 'var(--gray-400)') + '">' + I('star', 18) + '</button></div><span style="font:var(--label-14)">' + esc(p.name) + '</span><span class="caption" style="color:var(--gray-600)">' + esc(p.desc) + '</span><span class="row">' + chip(p.fn) + '<span class="caption">' + esc(p.team) + ' · ' + p.uses + ' uses</span></span></div>'; }).join('') + '</div>'
      : '<div class="empty" style="padding-top:40px"><b>Nothing here yet</b><p class="muted">' + (ui.promptTab === 'Mine' ? 'Open any prompt and choose "Save as my copy" to keep your own version.' : 'Star a prompt to find it here quickly.') + '</p></div>') +
    '</div></div>';
}

/* ---------- Assistants ---------- */
function vAssistants() {
  var tabs = ['Popular', 'My team', 'Mine'];
  var q = ui.asQuery.toLowerCase();
  var list = S.assistants.filter(function (a) { return (ui.asTab === 'Popular' || (ui.asTab === 'My team' && a.vis === 'My team') || (ui.asTab === 'Mine' && a.mine)) && (!q || (a.name + a.desc).toLowerCase().indexOf(q) >= 0); });
  return topbar(null, 'Assistants') + '<div class="page"><div class="page-inner"><div class="page-head"><div class="grow"><h1>Assistants</h1><p>Assistants answer from their own files and instructions. Pin the ones you use to the sidebar.</p></div><button class="btn btn-primary" data-go="assistants/new">' + I('plus', 18) + 'Create assistant</button></div>' +
    '<div class="row" style="margin-bottom:16px"><div class="tabs grow" style="margin:0;border:0" role="tablist">' + tabs.map(function (t) { return '<button class="tab ' + (ui.asTab === t ? 'active' : '') + '" role="tab" aria-selected="' + (ui.asTab === t) + '" data-act="as-tab" data-v="' + t + '">' + t + '</button>'; }).join('') + '</div><label class="sr" for="as-q">Search assistants</label><input class="input" id="as-q" style="width:280px" placeholder="Search assistants" value="' + esc(ui.asQuery) + '"></div>' +
    (list.length ? '<div class="grid3">' + list.map(function (a) { var pinned = S.pinned.indexOf(a.id) >= 0; return '<div class="card click" data-go="assistant/' + a.id + '" role="button" tabindex="0"><div class="row"><span class="ic-box">' + I(a.icon, 18) + '</span><span class="grow"></span><button class="icon-btn" aria-label="' + (pinned ? 'Unpin' : 'Pin') + ' ' + esc(a.name) + '" aria-pressed="' + pinned + '" data-act="pin" data-id="' + a.id + '" style="color:' + (pinned ? 'var(--orange-600)' : 'var(--gray-400)') + '">' + I('pin', 18) + '</button></div><span style="font:var(--label-14)">' + esc(a.name) + '</span><span class="caption" style="color:var(--gray-600)">' + esc(a.desc) + '</span><span class="row" style="flex-wrap:wrap">' + chip(a.vis, a.vis === 'Everyone' ? 'blue' : '') + (a.conf ? chip('Confidential files', 'red') : '') + '<span class="caption">' + esc(a.team) + ' · ' + a.files + ' files</span></span></div>'; }).join('') + '</div>'
      : '<div class="empty" style="padding-top:40px"><b>' + (ui.asTab === 'Mine' && !q ? 'You haven\'t made an assistant yet' : 'No assistants match') + '</b><p class="muted">' + (ui.asTab === 'Mine' && !q ? 'Give it instructions and files once, and your team can reuse it.' : 'Try another word, or create one.') + '</p><button class="btn btn-secondary" data-go="assistants/new">' + I('plus', 16) + 'Create assistant</button></div>') +
    '</div></div>';
}
function vNewAssistant(editId) {
  var f = ui.asForm;
  if (!f || f.editId !== (editId || null)) {
    var a = editId ? assistant(editId) : null;
    f = ui.asForm = a ? { editId: a.id, name: a.name, desc: a.desc, instructions: a.instructions, files: a.knowledge.slice(), vis: a.vis } : { editId: null, name: '', desc: '', instructions: '', files: [], vis: 'Only me' };
  }
  var hasConf = f.files.some(function (x) { return x[1] === 'Confidential'; });
  if (hasConf && f.vis === 'Everyone') f.vis = 'My team';
  var ok = f.name.trim() && f.instructions.trim();
  return topbar(null, editId ? 'Edit assistant' : 'Create assistant') + '<div class="page"><div class="page-inner" style="max-width:760px"><div class="page-head"><button class="icon-btn" aria-label="Back" data-go="assistants">' + I('chevron-left', 18) + '</button><div class="grow"><h1>' + (editId ? 'Edit assistant' : 'Create an assistant') + '</h1><p>Instructions and files once, reused by everyone you share it with.</p></div></div>' +
    '<div class="col" style="gap:20px">' +
    '<div class="field"><label for="na-name">Name</label><input class="input na" id="na-name" data-k="name" placeholder="For example: Bid Writer – Water" value="' + esc(f.name) + '"></div>' +
    '<div class="field"><label for="na-desc">What it does (one line)</label><input class="input na" id="na-desc" data-k="desc" placeholder="Shown on its card in the gallery" value="' + esc(f.desc) + '"></div>' +
    '<div class="field"><label for="na-ins">Instructions</label><textarea class="input na" id="na-ins" data-k="instructions" rows="5" placeholder="Who it helps, what it should do, the tone, and what it must never do.">' + esc(f.instructions) + '</textarea><span class="caption">Tip: start from a saved prompt. <button class="link" style="font:var(--label-12)" data-act="na-from-prompt">Use "Tender requirement reply"</button></span></div>' +
    '<div class="field"><label>Knowledge files</label>' + f.files.map(function (x, i) { return '<div class="row" style="border:1px solid var(--gray-200);border-radius:8px;padding:8px 12px">' + I('file', 16) + '<span class="grow">' + esc(x[0]) + '</span>' + clsChip(x[1]) + '<button class="icon-btn" aria-label="Remove ' + esc(x[0]) + '" data-act="na-unfile" data-i="' + i + '">' + I('x', 14) + '</button></div>'; }).join('') +
    '<div class="row"><button class="btn btn-secondary sm" data-act="na-file" data-v="Internal">' + I('plus', 14) + 'Add Bid style guide (Internal)</button><button class="btn btn-secondary sm" data-act="na-file" data-v="Confidential">' + I('plus', 14) + 'Add past bids (Confidential)</button></div></div>' +
    '<div class="field"><label>Who can use it</label><div class="col" style="gap:6px">' + [['Only me', 'Private draft. Test it before you share.'], ['My team', 'Bids · UK, 34 people.'], ['Everyone', hasConf ? 'Not available: a Confidential file is included. Remove it to share with everyone.' : 'All Arcadis employees can find and use it.']].map(function (v) { var dis = v[0] === 'Everyone' && hasConf; return '<button class="menu-item ' + (f.vis === v[0] ? 'sel' : '') + '" style="border:1px solid var(--gray-200)" data-act="na-vis" data-v="' + v[0] + '" ' + (dis ? 'aria-disabled="true"' : '') + '><span class="radio ' + (f.vis === v[0] ? 'on' : '') + '"></span><span><span style="font:var(--label-14);display:block;color:' + (dis ? 'var(--gray-500)' : 'inherit') + '">' + v[0] + '</span><span class="caption" style="color:' + (dis ? 'var(--red-700)' : '') + '">' + v[1] + '</span></span></button>'; }).join('') + '</div></div>' +
    '<div class="row" style="justify-content:flex-end;border-top:1px solid var(--gray-200);padding-top:16px"><button class="btn btn-tertiary" data-go="assistants">Cancel</button><button class="btn btn-primary" data-act="na-publish" ' + (ok ? '' : 'disabled') + '>' + I('check', 18) + (editId ? 'Save changes' : f.vis === 'Only me' ? 'Create' : 'Publish') + '</button></div>' +
    '</div></div></div>';
}

/* ---------- Chats ---------- */
function vChats() {
  var q = ui.chatQuery.toLowerCase();
  var list = S.chats.filter(function (c) { return !c.assistant && (!ui.chatFolder || c.folder === ui.chatFolder) && (!q || (c.title + ' ' + (c.snippet || '') + ' ' + c.messages.map(function (m) { return m.text || ''; }).join(' ')).toLowerCase().indexOf(q) >= 0); });
  var sel = Object.keys(ui.selChats).filter(function (k) { return ui.selChats[k]; });
  var folder = ui.chatFolder ? S.folders.find(function (f) { return f.id === ui.chatFolder; }) : null;
  return topbar(null, 'Chats') + '<div class="page"><div class="page-inner"><div class="page-head"><div class="grow"><h1>' + (folder ? esc(folder.name) : 'Chats') + '</h1><p>' + (folder ? '<button class="link" data-act="all-chats">All chats</button> · folder' : 'Search everything you have asked. Chats are kept for 90 days unless you turn history off.') + '</p></div><button class="btn btn-secondary" data-act="new-folder">' + I('folder', 18) + 'New folder</button></div>' +
    '<label class="sr" for="chat-q">Search chats</label><input class="input" id="chat-q" placeholder="Search titles and messages" value="' + esc(ui.chatQuery) + '" style="margin-bottom:16px">' +
    (sel.length ? '<div class="row" style="background:var(--gray-50);border-radius:10px;padding:8px 12px;margin-bottom:12px"><b style="font-weight:500" class="grow">' + sel.length + ' selected</b>' + S.folders.map(function (f) { return '<button class="btn btn-secondary sm" data-act="move-chats" data-id="' + f.id + '">' + I('folder', 14) + 'Move to ' + esc(f.name) + '</button>'; }).join('') + '<button class="btn btn-danger sm" data-act="delete-chats">' + I('trash', 14) + 'Delete</button></div>' : '') +
    (list.length ? '<table class="table"><tr><th style="width:40px"></th><th>Chat</th><th>Folder</th><th>Data class</th><th>When</th></tr>' + list.map(function (c) { var on = !!ui.selChats[c.id]; var f = S.folders.find(function (x) { return x.id === c.folder; }); return '<tr class="' + (on ? 'sel' : '') + '"><td><button class="check ' + (on ? 'on' : '') + '" role="checkbox" aria-checked="' + on + '" aria-label="Select ' + esc(c.title) + '" data-act="sel-chat" data-id="' + c.id + '">' + (on ? I('check', 12) : '') + '</button></td><td><button class="link" style="color:var(--gray-900);font:var(--label-14)" data-go="chat/' + c.id + '">' + esc(c.title) + '</button><div class="caption">' + esc(c.snippet || (c.messages[0] ? c.messages[0].text : '')) + '</div></td><td class="caption">' + (f ? esc(f.name) : '–') + '</td><td>' + clsChip(c.cls) + '</td><td class="caption">' + esc(c.when) + '</td></tr>'; }).join('') + '</table>'
      : '<div class="empty" style="padding-top:40px"><b>No chats match "' + esc(ui.chatQuery) + '"</b><p class="muted">Try a shorter word, or search all folders.</p></div>') +
    '</div></div>';
}

/* ---------- Settings ---------- */
function vSettings() {
  var tabs = ['General', 'Data and privacy', 'Footprint'];
  var t = ui.settingsTab;
  var h = topbar(null, 'Settings') + '<div class="page"><div class="page-inner" style="max-width:820px"><div class="page-head"><div class="grow"><h1>Settings</h1></div></div><div class="tabs" role="tablist">' + tabs.map(function (x) { return '<button class="tab ' + (t === x ? 'active' : '') + '" role="tab" aria-selected="' + (t === x) + '" data-act="settings-tab" data-v="' + x + '">' + x + '</button>'; }).join('') + '</div><div class="col" style="gap:12px">';
  function row(title, desc, on, act) { return '<div class="row card" style="flex-direction:row;align-items:center"><span class="grow"><span style="font:var(--label-14);display:block">' + title + '</span><span class="caption">' + desc + '</span></span><button class="toggle ' + (on ? 'on' : '') + '" role="switch" aria-checked="' + on + '" aria-label="' + title + '" data-act="' + act + '"></button></div>'; }
  if (t === 'General') {
    h += '<div class="card"><span style="font:var(--label-14)">Default model</span><div class="seg" style="margin-top:8px">' + MODELS.map(function (m) { return '<button class="' + (S.model === m.id ? 'on' : '') + '" data-act="set-default-model" data-v="' + m.id + '">' + m.id + '</button>'; }).join('') + '</div><span class="caption">Auto picks a lighter model for simple tasks. You can change it in any chat.</span></div>' +
      '<div class="card"><span style="font:var(--label-14)">The three rules</span><span class="caption">You agreed to these the first time you signed in.</span><button class="btn btn-secondary sm" style="align-self:flex-start" data-act="rules-again">' + I('shield', 14) + 'Read them again</button></div>';
  } else if (t === 'Data and privacy') {
    h += row('Keep chat history', 'Chats are kept for 90 days so you can search them. Turn off to delete each chat when you close it.', S.keepHistory, 'toggle-history') +
      '<table class="table"><tr><th>Data class</th><th>Examples</th><th>Allowed in ArcadisGPT</th></tr>' + [['Public', 'Published reports, standards', 'Yes, web on'], ['Internal', 'Procedures, non-client data', 'Yes'], ['Confidential', 'Client contracts, pricing', 'Only in a Confidential chat, web off'], ['Restricted', 'Personal data, security details', 'Never']].map(function (r) { return '<tr><td>' + clsChip(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table>';
  } else {
    h += row('Show the footprint under each answer', 'A small CO2e estimate next to the answer actions.', S.showCo2, 'toggle-co2') +
      '<div class="card" style="flex-direction:row;align-items:center"><span class="grow"><span style="font:var(--label-14);display:block">This month: ' + S.co2.toFixed(0) + ' g CO2e</span><span class="caption">Illustrative numbers in this prototype.</span></span><button class="btn btn-secondary sm" data-act="co2">See breakdown</button></div>';
  }
  return h + '</div></div></div>';
}

/* ---------- Drafts: build, check, export ---------- */
var EXTRA_CLAIM = { water: 'Packaged systems can treat blackwater on site for reuse.[w4]', concerns: 'Coordination between many providers drives cost overruns.[c5]' };
var BETTER = {
  m2: ['Predictive control of aeration, the largest energy use in most plants, can lower energy use. Published field results vary by plant.', ['m1']],
  w4: ['On-site blackwater treatment is possible where local rules allow it.', ['w1']],
  c5: ['Coordination between many providers is a common cause of cost overruns.', ['c2']]
};
function parseClaim(s) { var refs = []; var text = s.replace(/\[(\w\d)\]/g, function (_, k) { refs.push(k); return ''; }).trim(); return { text: text, refs: refs }; }
function claimFlag(refs) {
  for (var i = 0; i < refs.length; i++) { var R = REFS[refs[i]]; if (R.type === 'Vendor' && /\d+%/.test(R.quote)) return 'weak'; }
  for (var j = 0; j < refs.length; j++) if (REFS[refs[j]].year <= 2020) return 'old';
  return null;
}
function draftRefs(d) { var out = []; d.claims.forEach(function (c) { if (!c.removed) c.refs.forEach(function (k) { if (out.indexOf(k) < 0) out.push(k); }); }); return out; }
function syncFlags(d) {
  d.refs = draftRefs(d);
  d.flags = d.claims.filter(function (c) { return c.flag; }).map(function (c) { return { id: c.id, kind: c.flag, done: !!(c.removed || c.reviewed || c.fixed) }; });
}
function makeDraft(opts) {
  var topics = opts.topics, tmpl = opts.template;
  var d = { id: uid('dr-'), chatId: opts.chatId || null, template: tmpl, refStyle: opts.refStyle || 'Numbered footnotes', sections: opts.sections.slice(), exported: false, claims: [], text: {} };
  var first = topics[0] ? TOPICS[topics[0]] : null;
  d.title = opts.title || ((first ? first.title : 'Harbour tender response') + ' – ' + tmpl.toLowerCase());
  d.text.Summary = topics.map(function (k) { return TOPICS[k].summary; }).join(' ') || 'This section responds to requirement 4.2 of the harbour tender: our approach to PFAS sampling.';
  topics.forEach(function (k) { TOPICS[k].findings.concat(EXTRA_CLAIM[k] ? [EXTRA_CLAIM[k]] : []).forEach(function (f) { var p = parseClaim(f); d.claims.push({ id: uid('cl-'), text: p.text, refs: p.refs, flag: claimFlag(p.refs) }); }); });
  if (opts.assistantText) d.claims.push({ id: uid('cl-'), text: opts.assistantText, refs: [], flag: null, file: 'Harbour remediation bid 2024, p. 18' });
  d.text.Recommendations = topics.length ? 'Lead with the lowest-cost measures, phase the rest, and agree how results will be measured before work starts.' : 'Agree trigger values with the authority before the first sampling round.';
  d.text['Next steps'] = 'Confirm scope with the client and assign an owner for each recommendation.';
  syncFlags(d); S.drafts.unshift(d); save(); return d;
}
function vDraft(d) {
  var refs = d.refs, open = d.flags.filter(function (f) { return !f.done; });
  function sup(c) { return c.refs.map(function (k) { var n = refs.indexOf(k) + 1; return d.refStyle === 'Inline links' ? ' <sup>(' + esc(REFS[k].site) + ')</sup>' : '<sup>' + n + '</sup>'; }).join('') + (c.file ? '<sup>[' + esc(c.file) + ']</sup>' : ''); }
  var body = '<div class="caption">' + esc(d.template) + ' · Internal · draft</div><h1 contenteditable="true" spellcheck="true" data-dtitle>' + esc(d.title) + '</h1><p class="caption">Prepared with ArcadisGPT. Check every flagged line before you send.</p>';
  d.sections.forEach(function (s, i) {
    body += '<h3 id="sec-' + i + '">' + esc(s) + '</h3>';
    if (s === 'Key findings') body += '<ul>' + d.claims.filter(function (c) { return !c.removed; }).map(function (c) { var fl = c.flag && !c.reviewed && !c.fixed; return '<li><span contenteditable="true" data-claim="' + c.id + '" class="' + (fl ? 'flagged' : '') + '">' + esc(c.text) + '</span>' + sup(c) + '</li>'; }).join('') + '</ul>';
    else if (s === 'References') body += refs.length ? '<ol>' + refs.map(function (k) { var R = REFS[k]; return '<li style="font:var(--body-14)">' + esc(R.title) + '. ' + esc(R.site) + ', ' + R.year + '.</li>'; }).join('') + '</ol>' : '<p class="caption">No references.</p>';
    else body += '<p contenteditable="true" data-sec="' + esc(s) + '">' + esc(d.text[s] || 'Write this section…') + '</p>';
  });
  var checks = '<div class="row">' + I('list-checks', 18) + '<b class="h16 grow">Check before you send</b></div>' +
    '<div class="row caption">' + (open.length ? chip(open.length + (open.length === 1 ? ' to review' : ' to review'), 'amber') : chip('All checks passed', 'green')) + '</div>' +
    '<div class="chk"><div class="row">' + I('check-circle', 16, 'ok') + '<b style="font-weight:500">Every claim has a source</b></div><span class="caption">' + refs.length + ' references, numbered in order.</span></div>' +
    '<div class="chk"><div class="row">' + I('check-circle', 16, 'ok') + '<b style="font-weight:500">Data class: Internal</b></div><span class="caption">No Confidential text found in the draft.</span></div>' +
    d.claims.filter(function (c) { return c.flag; }).map(function (c) {
      var done = c.removed || c.reviewed || c.fixed, R = REFS[(c.fixed ? c.oldRef : c.refs[0])] || {};
      var title = c.flag === 'weak' ? 'Number from a vendor blog' : 'Source older than 5 years';
      var why = c.flag === 'weak' ? '"' + esc(c.text.slice(0, 60)) + (c.text.length > 60 ? '…' : '') + '" rests on ' + esc(R.site) + ' (' + R.year + '), which doesn\'t say how it was measured.' : esc(R.title) + ' (' + esc(R.site) + ', ' + R.year + ') may be out of date.';
      return '<div class="chk ' + (done ? '' : 'warn') + '"><div class="row">' + I(done ? 'check-circle' : 'alert', 16, done ? 'ok' : 'w') + '<b style="font-weight:500">' + (done ? (c.removed ? 'Claim removed' : c.fixed ? 'Better source used' : 'Reviewed by you') : title) + '</b></div>' +
        (done ? '<span class="caption">' + (c.fixed ? 'Now cites ' + esc(REFS[c.refs[0]].site) + ' (' + REFS[c.refs[0]].year + ').' : esc(title) + '.') + '</span>' : '<span class="caption" style="color:var(--gray-700)">' + why + '</span><div class="row" style="flex-wrap:wrap;gap:6px">' + (BETTER[c.refs[0]] ? '<button class="btn btn-secondary sm" data-act="flag-better" data-id="' + c.id + '">Find a better source</button>' : '') + '<button class="btn btn-tertiary sm" data-act="flag-remove" data-id="' + c.id + '">Remove claim</button><button class="btn btn-tertiary sm" data-act="flag-ok" data-id="' + c.id + '">I checked it</button></div>') + '</div>';
    }).join('');
  var c = chat(d.chatId);
  return '<header class="topbar"><button class="icon-btn" aria-label="Back" data-act="draft-back" data-id="' + d.id + '">' + I('chevron-left', 18) + '</button><span class="title" style="max-width:none">' + esc(d.title) + '</span><span class="caption">' + (c ? 'From "' + esc(c.title) + '"' : 'From Documents') + ' · saved</span><span class="grow"></span><span class="chip orange" title="Answers are scripted examples. No real AI is called.">Prototype</span><button class="btn btn-primary sm" data-act="export" data-id="' + d.id + '">' + I('download', 16) + (d.exported ? 'Export again' : 'Export to Word') + '</button></header>' +
    '<div class="editor"><nav class="outline" aria-label="Outline"><span class="overline" style="padding:0 10px 6px">Outline</span>' + d.sections.map(function (s, i) { return '<button data-act="outline-jump" data-i="' + i + '">' + esc(s) + '</button>'; }).join('') + '</nav>' +
    '<article class="doc-page" id="docpage">' + body + '</article><aside class="checks" aria-label="Checks">' + checks + '</aside></div>';
}
function exportDraft(d) {
  var refs = d.refs;
  var html = '<html><head><meta charset="utf-8"><title>' + esc(d.title) + '</title></head><body style="font-family:Calibri,Arial,sans-serif"><h1>' + esc(d.title) + '</h1>' + d.sections.map(function (s) {
    if (s === 'Key findings') return '<h3>' + esc(s) + '</h3><ul>' + d.claims.filter(function (c) { return !c.removed; }).map(function (c) { return '<li>' + esc(c.text) + c.refs.map(function (k) { return '<sup>' + (refs.indexOf(k) + 1) + '</sup>'; }).join('') + '</li>'; }).join('') + '</ul>';
    if (s === 'References') return '<h3>References</h3><ol>' + refs.map(function (k) { var R = REFS[k]; return '<li>' + esc(R.title) + '. ' + esc(R.site) + ', ' + R.year + '.</li>'; }).join('') + '</ol>';
    return '<h3>' + esc(s) + '</h3><p>' + esc(d.text[s] || '') + '</p>';
  }).join('') + '<p style="color:#888;font-size:9pt">Prototype export. Fictional content.</p></body></html>';
  try {
    var blob = new Blob([html], { type: 'application/msword' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = d.title.replace(/[^\w\- ]+/g, '').replace(/\s+/g, '-') + '.doc';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  } catch (e) { /* download blocked: still mark as exported */ }
  d.exported = true;
  var c = chat(d.chatId);
  if (c && !c.messages.some(function (m) { return m.role === 'doc' && m.draftId === d.id; })) c.messages.push({ role: 'doc', draftId: d.id });
  save(); ui.modal = null; render();
  toast('Exported "' + esc(d.title) + '.doc". It\'s also saved in Documents → Drafts.', c ? 'Back to chat' : null, function () { go('chat/' + c.id); });
}
function mExportConfirm(d) {
  var open = d.flags.filter(function (f) { return !f.done; }).length;
  return '<div class="scrim" data-act="close-layer"><div class="modal" role="dialog" aria-modal="true" aria-label="Export with open flags" style="width:480px" data-stop><span class="ic-box" style="background:var(--amber-50);color:var(--amber-700);margin-bottom:12px">' + I('alert', 18) + '</span><h2>' + open + (open === 1 ? ' flag is' : ' flags are') + ' still open</h2><p class="muted">Flagged lines are highlighted in the export too, so a reviewer can see them. You can still fix them first.</p><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn btn-secondary" data-act="close-layer">Review flags</button><button class="btn btn-primary" data-act="export-anyway" data-id="' + d.id + '">Export anyway</button></div></div></div>';
}
function mAttach() {
  var c = currentChat();
  var have = (c ? c.files : []).concat(ui.attach.map(function (a) { return a.name; }));
  return '<div class="scrim" data-act="close-layer"><div class="modal" role="dialog" aria-modal="true" aria-label="Attach files" style="width:560px" data-stop><div class="row"><h2 class="grow">Attach files</h2><button class="icon-btn" aria-label="Close" data-act="close-layer">' + I('x', 18) + '</button></div><p class="muted" style="margin:4px 0 12px">From your Documents. A Confidential file makes this chat Confidential and turns web search off.</p>' +
    S.docs.map(function (d) { var on = !!(ui.attachSel || {})[d.id], had = have.indexOf(d.name) >= 0; return '<button class="menu-item" data-act="attach-sel" data-id="' + d.id + '" ' + (had ? 'aria-disabled="true"' : '') + '><span class="check ' + (on || had ? 'on' : '') + '">' + (on || had ? I('check', 12) : '') + '</span><span class="grow"><span style="font:var(--label-14);display:block">' + esc(d.name) + '</span><span class="caption">' + d.pages + ' pages' + (had ? ' · already in this chat' : '') + '</span></span>' + clsChip(d.cls) + '</button>'; }).join('') +
    '<div class="row" style="margin-top:16px"><button class="btn btn-tertiary" data-act="upload-here">' + I('upload', 16) + 'Upload from computer</button><span class="grow"></span><button class="btn btn-secondary" data-act="close-layer">Cancel</button><button class="btn btn-primary" data-act="attach-done">Attach</button></div></div></div>';
}
function mRules() { return mFirstRun().replace('id="fr-start" data-act="accept" disabled', 'id="fr-start" data-act="close-layer"').replace('Start using ArcadisGPT', 'Close').replace('<input type="checkbox" id="fr-ok">', '<input type="checkbox" id="fr-ok" checked disabled>'); }
function tooltip(btn) {
  var k = btn.getAttribute('data-ref'), R = REFS[k], r = btn.getBoundingClientRect();
  var top = r.bottom + 8; if (top + 170 > window.innerHeight) top = r.top - 178;
  return '<div class="tooltip-card" style="left:' + Math.min(r.left - 20, window.innerWidth - 360) + 'px;top:' + top + 'px" role="tooltip"><div class="row">' + chip(R.type, R.tone) + '<span class="caption">' + esc(R.site) + ' · ' + R.year + '</span></div><b style="font:var(--label-14)">' + esc(R.title) + '</b><span class="caption" style="color:var(--gray-300)">"' + esc(R.quote) + '"</span>' + (R.year <= 2020 ? '<span class="caption" style="color:var(--highlight-200)">Older than 5 years: check before you use it.</span>' : '') + '<a href="#" data-act="open-ref" data-ref="' + k + '">Open source ↗</a></div>';
}

/* ---------- Render and routing ---------- */
var POP_ANCHOR = { model: '[data-act="model-pop"]', sources: '[data-act="sources-pop"]', cls: '[data-act="class-pop"]', slash: '.composer', user: '[data-act="user-menu"]' };
function layerHtml() {
  var r = route(), h = '';
  if (S.signedIn && !S.accepted) return mFirstRun();
  if (ui.modal === 'co2') h += mCo2();
  else if (ui.modal === 'task') h += mTask();
  else if (ui.modal === 'attach') h += mAttach();
  else if (ui.modal === 'rules') h += mRules();
  else if (ui.modal && ui.modal.indexOf('export:') === 0) { var d = draft(ui.modal.slice(7)); if (d) h += mExportConfirm(d); }
  if (ui.drawer) {
    if (ui.drawer.type === 'prompt') h += dPrompt(prompt(ui.drawer.id));
    else if (ui.drawer.type === 'builder' && currentChat()) h += dDocBuilder();
    else if (ui.drawer.type === 'about') h += dAbout(assistant(ui.drawer.id));
  }
  if (ui.pop) {
    var fn = { model: pModel, sources: pSources, cls: pClass, slash: pSlash, user: pUser }[ui.pop];
    var place = ui.pop === 'model' ? 'below' : 'above';
    h += popAt(POP_ANCHOR[ui.pop], fn(), place);
  }
  if (ui.tip) h += ui.tip;
  return h;
}
function renderLayer() {
  $('#layer').innerHTML = layerHtml();
  var pop = $('#layer .pop');
  if (pop) {
    var r = pop.getBoundingClientRect(), a = document.querySelector(POP_ANCHOR[ui.pop]);
    if (r.top < 8 && a) { var ar = a.getBoundingClientRect(); pop.style.bottom = 'auto'; pop.style.top = (ar.bottom + 8) + 'px'; r = pop.getBoundingClientRect(); }
    if (r.bottom > window.innerHeight - 8) { pop.style.top = Math.max(8, window.innerHeight - 8 - r.height) + 'px'; pop.style.bottom = 'auto'; }
    if (r.right > window.innerWidth - 16) pop.style.left = (window.innerWidth - 16 - r.width) + 'px';
  }
}
function view() {
  var r = route();
  if (!S.signedIn) return r[0] === 'no-access' ? vNoAccess() : vSignin();
  switch (r[0]) {
    case 'chat': var c = chat(r[1]); if (!c) { location.replace('#/home'); return layout(null, vHome()); } return layout(c.assistant ? null : 'chats-x', vChat(c));
    case 'assistant':
      var a = assistant(r[1]); if (!a) return layout('assistants', vAssistants());
      var ac = S.chats.find(function (x) { return x.assistant === a.id; }) || newChat({ assistant: a.id, title: a.name, web: false, cls: a.conf ? 'Confidential' : 'Internal' });
      location.replace('#/chat/' + ac.id); return layout(null, vChat(ac));
    case 'documents':
      if (r[1] === 'ask') return layout('documents', vAsk());
      if (r[1] === 'eval') return layout('documents', vEval());
      return layout('documents', vDocuments());
    case 'prompts': return layout('prompts', vPrompts());
    case 'assistants': return layout('assistants', r[1] === 'new' ? vNewAssistant(r[2]) : vAssistants());
    case 'chats': return layout('chats', vChats());
    case 'settings': return layout(null, vSettings());
    case 'draft': var d = draft(r[1]); if (!d) { location.replace('#/documents'); return layout('documents', vDocuments()); } return layout('documents', vDraft(d));
    default: return layout(null, vHome());
  }
}
function render() {
  var ae = document.activeElement, fid = ae && ae.id, sel = ae && ae.selectionStart;
  var sc = $('#scroll'), keep = sc ? sc.scrollTop : null, page = $('.page'), pkeep = page ? page.scrollTop : null;
  $('#app').innerHTML = view();
  renderLayer();
  if (fid) { var el = document.getElementById(fid); if (el && el !== document.body) { el.focus(); try { if (sel != null && el.setSelectionRange) el.setSelectionRange(sel, sel); } catch (e) {} } }
  var sc2 = $('#scroll'); if (sc2 && keep != null) sc2.scrollTop = keep;
  var p2 = $('.page'); if (p2 && pkeep != null && ui.keepPageScroll) p2.scrollTop = pkeep;
  ui.keepPageScroll = false;
  autosize();
}
function autosize() { var t = $('#composer-input'); if (t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 200) + 'px'; } }
function closeLayers() { ui.pop = null; ui.modal = null; ui.drawer = null; ui.tip = null; ui.attachSel = null; }

/* ---------- Actions ---------- */
function msgAt(i) { var c = currentChat(); return c ? c.messages[+i] : null; }
function stopStream() {
  var st = ui.streaming; if (!st) return;
  clearInterval(st.timer); st.msg.done = true; st.msg.stopped = true; ui.streaming = null; save(); render();
}
function startFromGo(g) {
  if (g.indexOf('prompt:') === 0) { ui.drawer = { type: 'prompt', id: g.slice(7) }; ui.promptVals = {}; renderLayer(); return; }
  if (g === 'tender') { ui.selDocs = { d1: true }; ui.askQ = []; ui.askPage = null; go('documents/ask'); return; }
  if (g.indexOf('ask:') === 0) send(g.slice(4));
}
function attachDocs(ids) {
  var c = currentChat(), conf = false;
  ids.forEach(function (id) { var d = S.docs.find(function (x) { return x.id === id; }); if (!d) return; ui.attach.push({ name: d.name, size: d.pages + ' pages' }); if (d.cls === 'Confidential') conf = true; });
  if (conf) {
    if (c && c.cls !== 'Confidential') { c.cls = 'Confidential'; c.web = false; if (c.messages.length) c.messages.push({ role: 'note', text: 'Chat marked Confidential because a Confidential file was added. Web search is off.' }); }
    if (!c) ui.newCls = 'Confidential';
    toast('A Confidential file was added, so this chat is now Confidential and web search is off.');
  } else if (c && c.web && ids.length) { /* files and web both used */ }
  save();
}
var A = {
  'signin': function () { S.signedIn = true; save(); go('home'); },
  'accept': function () { S.accepted = true; save(); render(); toast('You\'re all set. Try a demo question below.'); },
  'policy': function () { toast('The full AI policy opens on the intranet. Not part of this prototype.'); },
  'new-chat': function () { ui.composer = ''; ui.attach = []; ui.warn = null; ui.newCls = null; ui.newNoWeb = false; go('home'); setTimeout(function () { var t = $('#composer-input'); t && t.focus(); }, 30); },
  'search-chats': function () { ui.chatFolder = null; go('chats'); setTimeout(function () { var t = $('#chat-q'); t && t.focus(); }, 30); },
  'open-folder': function (el) { ui.chatFolder = el.dataset.id; ui.selChats = {}; go('chats'); },
  'all-chats': function () { ui.chatFolder = null; render(); },
  'co2': function () { closeLayers(); ui.modal = 'co2'; renderLayer(); },
  'toggle-co2': function () { S.showCo2 = !S.showCo2; save(); render(); },
  'toggle-history': function () { S.keepHistory = !S.keepHistory; save(); render(); toast(S.keepHistory ? 'Chat history is on. Chats are kept for 90 days.' : 'Chat history is off. New chats are deleted when you close them.'); },
  'user-menu': function () { ui.pop = ui.pop === 'user' ? null : 'user'; renderLayer(); },
  'go-settings': function () { closeLayers(); go('settings'); },
  'reset': function () { try { localStorage.removeItem(KEY); } catch (e) {} S = freshState(); S.signedIn = true; closeLayers(); ui.selDocs = {}; ui.selChats = {}; ui.askQ = []; ui.uploads = []; ui.composer = ''; ui.attach = []; save(); go('home'); },
  'signout': function () { S.signedIn = false; save(); closeLayers(); go('signin'); },
  'noop-collapse': function () { toast('Collapsing the sidebar isn\'t part of this prototype.'); },
  'share': function () { toast('Link copied. Only people allowed to see this chat\'s data class can open it.'); },
  'learn': function () { toast('Opens the page on the Arcadis intranet. Not part of this prototype.'); },
  'home-cat': function (el) { ui.homeCat = el.dataset.v; render(); },
  'starter': function (el) { startFromGo(el.dataset.go2); },
  'ask': function (el) { closeLayers(); send(el.dataset.q); },
  'model-pop': function () { ui.pop = ui.pop === 'model' ? null : 'model'; renderLayer(); },
  'sources-pop': function () { ui.pop = ui.pop === 'sources' ? null : 'sources'; renderLayer(); },
  'class-pop': function () { ui.pop = ui.pop === 'cls' ? null : 'cls'; renderLayer(); },
  'set-model': function (el) {
    var c = currentChat(), v = el.dataset.v;
    if (c) { if (c.model !== v && c.messages.length) c.messages.push({ role: 'note', text: 'Switched to ' + v + '. Earlier answers keep the model they used.' }); c.model = v; } else S.model = v;
    save(); ui.pop = null; render();
  },
  'set-default-model': function (el) { S.model = el.dataset.v; save(); render(); toast('New chats now start with ' + S.model + '.'); },
  'depth': function (el) { S.depth = el.dataset.v; save(); renderLayer(); },
  'image-tool': function () { ui.pop = null; renderLayer(); toast('In the live product this opens the image tool (DALL-E 3). Not part of this prototype.'); },
  'src-web': function () { var c = currentChat(); if (c) { c.web = !c.web; if (c.messages.length) c.messages.push({ role: 'note', text: c.web ? 'Web search turned on.' : 'Web search turned off.' }); } else ui.newNoWeb = !ui.newNoWeb; save(); render(); },
  'src-files': function () { ui.pop = null; ui.modal = 'attach'; ui.attachSel = {}; renderLayer(); },
  'src-arc': function () { var c = currentChat(); if (c) { c.arcadis = !c.arcadis; save(); render(); } toast('Arcadis knowledge is a pilot: policies, templates and past bids you already have access to.'); },
  'set-class': function (el) {
    var v = el.dataset.v, c = currentChat();
    if (v === 'Restricted') { ui.pop = null; renderLayer(); toast('Restricted data is never allowed in ArcadisGPT. Remove personal or security details first.'); return; }
    if (c) { if (c.cls !== v && c.messages.length) c.messages.push({ role: 'note', text: 'Chat marked ' + v + '.' + (v === 'Confidential' ? ' Web search is off.' : '') }); c.cls = v; if (v === 'Confidential') c.web = false; }
    else { ui.newCls = v; if (v === 'Confidential') ui.newNoWeb = true; }
    save(); ui.pop = null; render();
  },
  'warn-switch': function () { var c = chat(ui.warn.chatId) || currentChat(), t = ui.warn.text; c.cls = 'Confidential'; c.web = false; c.messages.push({ role: 'note', text: 'Chat marked Confidential. Web search is off.' }); ui.warn = null; send(t, { skipCheck: true, chat: c }); },
  'warn-edit': function () { ui.warn = null; render(); var t = $('#composer-input'); t && t.focus(); },
  'warn-fp': function () { var t = ui.warn.text, c = chat(ui.warn.chatId); ui.warn = null; send(t, { skipCheck: true, chat: c }); toast('Thanks. We use these reports to tune the check.'); },
  'attach': function () { ui.modal = 'attach'; ui.attachSel = {}; renderLayer(); },
  'attach-sel': function (el) { if (el.getAttribute('aria-disabled')) return; var id = el.dataset.id; ui.attachSel[id] = !ui.attachSel[id]; renderLayer(); },
  'attach-done': function () { var ids = Object.keys(ui.attachSel || {}).filter(function (k) { return ui.attachSel[k]; }); closeLayers(); attachDocs(ids); render(); var t = $('#composer-input'); t && t.focus(); },
  'upload-here': function () { closeLayers(); ui.attach.push({ name: 'Site-notes-October.docx', size: '84 KB' }); render(); toast('Added Site-notes-October.docx.'); },
  'unattach': function (el) { ui.attach.splice(+el.dataset.i, 1); render(); },
  'prompts-quick': function () { ui.composer = '/'; ui.pop = 'slash'; ui.slashIndex = 0; render(); var t = $('#composer-input'); if (t) { t.focus(); t.setSelectionRange(1, 1); } },
  'slash-pick': function (el) { ui.pop = null; ui.composer = ''; ui.drawer = { type: 'prompt', id: el.dataset.id }; ui.promptVals = {}; render(); },
  'mic': function () { toast('Dictation isn\'t part of this prototype.'); },
  'send': function () { send(ui.composer); },
  'stop': function () { stopStream(); },
  'weak-official': function () { var c = currentChat(); c.messages.push({ role: 'user', text: 'Search official and peer-reviewed sources only' }); var m = { role: 'ai', answer: { kind: 'web', lead: 'Official and peer-reviewed sources give no figure for Dutch offices. Here is what they do support.', blocks: ['<ul><li>Greywater from basins and showers can cover most toilet flushing in offices.[w2]</li><li>Savings depend on occupancy and fixtures, so measure a baseline first.[w1]</li></ul>', '<p>For a bid, quote a range only from a measured case study, or commit to measuring savings in the first year.</p>'], refs: ['w1', 'w2'], followups: [['Net-zero water strategies for AEC projects', 'water']] }, shown: 0, done: false, model: c.model, secs: 6, co2: 0.3 }; c.messages.push(m); save(); render(); stream(c, m); },
  'weak-general': function () { var c = currentChat(); c.messages.push({ role: 'user', text: 'Answer from general knowledge' }); var m = { role: 'ai', answer: { kind: 'none', lead: 'From general knowledge, with no live sources:', blocks: ['<p>Greywater reuse in offices mostly serves toilet flushing. Reported savings vary widely with occupancy and fixtures, so don\'t quote a percentage without a measured source.</p>'] }, shown: 0, done: false, model: c.model, secs: 3, co2: 0.1 }; c.messages.push(m); save(); render(); stream(c, m); },
  'copy': function (el) { var m = msgAt(el.dataset.i); var a = m.answer, refs = a.refs || []; var txt = plain([a.lead].concat(a.blocks || []).join('\n')) + (refs.length ? '\n\nReferences\n' + refs.map(function (k, i) { return (i + 1) + '. ' + REFS[k].title + ', ' + REFS[k].site + ', ' + REFS[k].year; }).join('\n') : ''); try { navigator.clipboard.writeText(txt); } catch (e) {} toast('Copied, with the references at the end.'); },
  'regen': function (el) { var c = currentChat(), i = +el.dataset.i, old = c.messages[i]; var m = { role: 'ai', answer: old.answer, shown: 0, done: false, model: c.model, secs: old.secs + 1, co2: old.co2 }; c.messages.splice(i, 1, m); save(); render(); stream(c, m); },
  'fb-up': function (el) { var m = msgAt(el.dataset.i); m.fb = m.fb === 'up' ? null : 'up'; ui.feedbackFor = null; save(); render(); if (m.fb) toast('Thanks. Good answers help the AI team pick defaults.'); },
  'fb-down': function (el) { var c = currentChat(); ui.fbReasons = []; ui.feedbackFor = ui.feedbackFor === c.id + ':' + el.dataset.i ? null : c.id + ':' + el.dataset.i; render(); },
  'fb-reason': function (el) { var r = el.dataset.v, a = ui.fbReasons; var i = a.indexOf(r); if (i >= 0) a.splice(i, 1); else a.push(r); el.classList.toggle('active'); },
  'fb-close': function () { ui.feedbackFor = null; render(); },
  'fb-send': function (el) { var m = msgAt(el.dataset.i); m.fb = 'down'; ui.feedbackFor = null; save(); render(); toast('Feedback sent to the AI team. Thank you.'); },
  'cite': function (el) { ui.tip = tooltip(el); renderLayer(); },
  'open-ref': function (el) { var R = REFS[el.dataset.ref]; ui.tip = null; renderLayer(); toast('In the live product this opens ' + esc(R.site) + ' in a new tab.'); },
  'open-file': function () { toast('Opens the file at the cited page. Not part of this prototype.'); },
  'to-doc': function () {
    var c = currentChat();
    ui.builder = { template: c.assistant ? 'Bid section' : 'Client memo', include: {}, sections: c.assistant ? ['Summary', 'Key findings', 'Next steps', 'References'] : ['Summary', 'Key findings', 'Recommendations', 'References'], refs: 'Numbered footnotes' };
    closeLayers(); ui.drawer = { type: 'builder' }; renderLayer();
  },
  'b-template': function (el) { ui.builder.template = el.dataset.v; renderLayer(); },
  'b-inc': function (el) { var i = el.dataset.i; ui.builder.include[i] = ui.builder.include[i] === false; renderLayer(); },
  'b-up': function (el) { var s = ui.builder.sections, i = +el.dataset.i; if (i > 0) { var t = s[i - 1]; s[i - 1] = s[i]; s[i] = t; } renderLayer(); },
  'b-del': function (el) { ui.builder.sections.splice(+el.dataset.i, 1); renderLayer(); },
  'b-add': function () { var s = ui.builder.sections; if (s.indexOf('Next steps') < 0) s.splice(Math.max(s.length - 1, 0), 0, 'Next steps'); else toast('All available sections are already in.'); renderLayer(); },
  'b-refs': function (el) { ui.builder.refs = el.dataset.v; renderLayer(); },
  'create-draft': function () {
    var c = currentChat(), b = ui.builder, topics = [], asText = null;
    c.messages.forEach(function (m, i) { if (m.role === 'ai' && m.done && b.include[i] !== false) { if (m.answer.topic && topics.indexOf(m.answer.topic) < 0) topics.push(m.answer.topic); if (m.answer.kind === 'assistant' || m.answer.kind === 'files') asText = plain(m.answer.lead); } });
    if (!topics.length && !asText) { toast('Pick at least one answer to include.'); return; }
    var d = makeDraft({ chatId: c.id, topics: topics, template: b.template, sections: b.sections, refStyle: b.refs, assistantText: topics.length ? null : asText, title: topics.length ? null : (c.assistant ? 'Requirement 4.2 – PFAS sampling approach' : c.title) });
    closeLayers(); go('draft/' + d.id);
  },
  'flag-better': function (el) { var d = draft(route()[1]), cl = d.claims.find(function (x) { return x.id === el.dataset.id; }), b = BETTER[cl.refs[0]]; cl.oldRef = cl.refs[0]; cl.text = b[0]; cl.refs = b[1].slice(); cl.fixed = true; syncFlags(d); save(); ui.keepPageScroll = true; render(); toast('Replaced with a better source: ' + esc(REFS[b[1][0]].site) + ' (' + REFS[b[1][0]].year + ').'); },
  'flag-remove': function (el) { var d = draft(route()[1]), cl = d.claims.find(function (x) { return x.id === el.dataset.id; }); cl.removed = true; syncFlags(d); save(); render(); toast('Claim removed.', 'Undo', function () { cl.removed = false; syncFlags(d); save(); render(); }); },
  'flag-ok': function (el) { var d = draft(route()[1]), cl = d.claims.find(function (x) { return x.id === el.dataset.id; }); cl.reviewed = true; syncFlags(d); save(); render(); },
  'export': function (el) { var d = draft(el.dataset.id); if (d.flags.some(function (f) { return !f.done; })) { ui.modal = 'export:' + d.id; renderLayer(); } else exportDraft(d); },
  'export-anyway': function (el) { exportDraft(draft(el.dataset.id)); },
  'outline-jump': function (el) { var t = document.getElementById('sec-' + el.dataset.i); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  'draft-back': function (el) { var d = draft(el.dataset.id); go(d.chatId && chat(d.chatId) ? 'chat/' + d.chatId : 'documents'); },
  'pin': function (el) { var id = el.dataset.id, i = S.pinned.indexOf(id), a = assistant(id); if (i >= 0) S.pinned.splice(i, 1); else S.pinned.push(id); save(); ui.keepPageScroll = true; render(); toast(i >= 0 ? 'Unpinned ' + esc(a.name) + '.' : 'Pinned ' + esc(a.name) + ' to the sidebar.'); },
  'about-assistant': function (el) { ui.drawer = { type: 'about', id: el.dataset.id }; renderLayer(); },
  'close-layer': function () { closeLayers(); renderLayer(); },
  /* documents */
  'doc-tab': function (el) { ui.docTab = el.dataset.v; render(); },
  'sel-doc': function (el) { var id = el.dataset.id; ui.selDocs[id] = !ui.selDocs[id]; ui.keepPageScroll = true; render(); },
  'clear-docs': function () { ui.selDocs = {}; render(); },
  'choose-task': function () { ui.task = 'ask'; ui.modal = 'task'; renderLayer(); },
  'pick-task': function (el) { ui.task = el.dataset.v; renderLayer(); },
  'run-task': function () {
    var t = ui.task, sel = S.docs.filter(function (d) { return ui.selDocs[d.id]; }); closeLayers();
    if (t === 'ask') { ui.askQ = []; ui.askPage = null; go('documents/ask'); }
    else if (t === 'eval') go('documents/eval');
    else if (t === 'sum') { var conf = sel.some(function (d) { return d.cls === 'Confidential'; }); var c = newChat({ title: 'Summary of ' + sel.length + (sel.length === 1 ? ' file' : ' files'), web: false, files: sel.map(function (d) { return d.name; }), cls: conf ? 'Confidential' : 'Internal' }); go('chat/' + c.id); send('Summarise ' + sel.map(function (d) { return d.name; }).join(', '), { chat: c }); }
    else { var d = makeDraft({ topics: [], template: 'Bid section', sections: ['Summary', 'Key findings', 'Next steps', 'References'], title: 'Harbour tender – response outline', assistantText: 'Our approach starts with a staged site investigation, so sampling follows what we find.' }); go('draft/' + d.id); }
  },
  'upload': function () {
    var ok = { id: uid('u'), name: 'Harbour-addendum-2.pdf', p: 0 }, bad = { id: uid('u'), name: 'site-photos.zip', error: 'ZIP files aren\'t supported. Upload the PDFs inside it instead.' };
    ui.uploads.push(ok, bad); render();
    var t = setInterval(function () { ok.p = Math.min(100, ok.p + 25); if (ok.p >= 100) { clearInterval(t); ui.uploads = ui.uploads.filter(function (u) { return u !== ok; }); S.docs.unshift({ id: uid('d'), name: ok.name, kind: 'pdf', pages: 9, status: 'Ready', cls: 'Confidential', added: 'Just now' }); save(); toast('Harbour-addendum-2.pdf is ready. It was marked Confidential because it came from the tender folder.'); } if (route()[0] === 'documents') { ui.keepPageScroll = true; render(); } }, 500);
  },
  'dismiss-upload': function (el) { ui.uploads = ui.uploads.filter(function (u) { return u.id !== el.dataset.id; }); render(); },
  'ask-doc': function (el) { askDoc(el.dataset.q); },
  'ask-doc-send': function () { var t = $('#ask-input'); askDoc(t.value); },
  'show-page': function (el) { ui.askPage = +el.dataset.p; render(); },
  'export-eval': function () { toast('Exported the table to Excel. Not a real file in this prototype.'); },
  'fix-req': function (el) { var c = S.chats.find(function (x) { return x.assistant === 'a1'; }) || newChat({ assistant: 'a1', title: assistant('a1').name, web: false, cls: 'Confidential' }); go('chat/' + c.id); send('Draft our answer to requirement: ' + el.dataset.q, { chat: c }); },
  /* prompts */
  'prompt-tab': function (el) { ui.promptTab = el.dataset.v; render(); },
  'prompt-fn': function (el) { ui.promptFn = el.dataset.v; render(); },
  'open-prompt': function (el) { ui.drawer = { type: 'prompt', id: el.dataset.id }; ui.promptVals = {}; renderLayer(); },
  'star': function (el) { var p = prompt(el.dataset.id); p.starred = !p.starred; save(); ui.keepPageScroll = true; render(); },
  'new-prompt': function () { toast('Writing a new prompt isn\'t part of this prototype. Try "Save as my copy" on any prompt.'); },
  'save-prompt': function (el) { var p = prompt(el.dataset.id); var cp = JSON.parse(JSON.stringify(p)); cp.id = uid('p'); cp.name = 'My copy – ' + p.name; cp.mine = true; cp.starred = false; cp.uses = '0'; cp.team = 'Only me'; cp.fields = cp.fields.map(function (f) { return [f[0], ui.promptVals[f[0]] != null ? ui.promptVals[f[0]] : f[1]]; }); S.prompts.push(cp); save(); closeLayers(); render(); toast('Saved to Prompts → Mine.', 'View', function () { ui.promptTab = 'Mine'; go('prompts'); }); },
  'run-prompt': function (el) {
    var p = prompt(el.dataset.id), vals = ui.promptVals || {};
    var text = p.tpl.replace(/\{([^}]+)\}/g, function (_, k) { var f = p.fields.find(function (x) { return x[0] === k; }); return vals[k] != null ? vals[k] : (f ? f[1] : k); });
    closeLayers();
    var c = newChat({ title: p.name, promptRun: p.id === 'p1', web: p.id !== 'p1', files: p.id === 'p1' ? ['Progress-report-September.docx'] : [] });
    go('chat/' + c.id); send(text, { chat: c, skipCheck: true });
  },
  /* assistants */
  'as-tab': function (el) { ui.asTab = el.dataset.v; render(); },
  'na-from-prompt': function () { ui.asForm.instructions = prompt('p3').tpl; render(); },
  'na-file': function (el) { var f = ui.asForm, v = el.dataset.v; var name = v === 'Confidential' ? 'Winning bids 2022–2026 (41 files)' : 'Bid style guide v5.docx'; if (!f.files.some(function (x) { return x[0] === name; })) f.files.push([name, v]); if (v === 'Confidential' && f.vis === 'Everyone') toast('Sharing changed to My team, because Confidential files can\'t go to everyone.'); render(); },
  'na-unfile': function (el) { ui.asForm.files.splice(+el.dataset.i, 1); render(); },
  'na-vis': function (el) { if (el.getAttribute('aria-disabled')) { toast('Remove the Confidential file to share with everyone.'); return; } ui.asForm.vis = el.dataset.v; render(); },
  'na-publish': function () {
    var f = ui.asForm, a = f.editId ? assistant(f.editId) : null;
    var conf = f.files.some(function (x) { return x[1] === 'Confidential'; });
    if (!a) { a = { id: uid('a'), team: 'Bids · UK', owner: 'Priya Nair', icon: 'bot', mine: true, updated: 'just now' }; S.assistants.unshift(a); S.pinned.push(a.id); }
    a.name = f.name.trim(); a.desc = f.desc.trim() || 'Made by Priya.'; a.instructions = f.instructions; a.knowledge = f.files.slice(); a.files = f.files.length; a.vis = f.vis; a.conf = conf;
    ui.asForm = null; save(); go('assistant/' + a.id); toast((f.editId ? 'Saved ' : f.vis === 'Only me' ? 'Created ' : 'Published ') + esc(a.name) + '. It\'s pinned to your sidebar.');
  },
  /* chats */
  'sel-chat': function (el) { var id = el.dataset.id; ui.selChats[id] = !ui.selChats[id]; ui.keepPageScroll = true; render(); },
  'move-chats': function (el) { var ids = Object.keys(ui.selChats).filter(function (k) { return ui.selChats[k]; }), f = S.folders.find(function (x) { return x.id === el.dataset.id; }); var prev = ids.map(function (id) { return [id, chat(id).folder]; }); ids.forEach(function (id) { chat(id).folder = f.id; }); ui.selChats = {}; save(); render(); toast('Moved ' + ids.length + (ids.length === 1 ? ' chat' : ' chats') + ' to ' + esc(f.name) + '.', 'Undo', function () { prev.forEach(function (p) { chat(p[0]).folder = p[1]; }); save(); render(); }); },
  'delete-chats': function () { var ids = Object.keys(ui.selChats).filter(function (k) { return ui.selChats[k]; }); var removed = S.chats.filter(function (c) { return ids.indexOf(c.id) >= 0; }); S.chats = S.chats.filter(function (c) { return ids.indexOf(c.id) < 0; }); ui.selChats = {}; save(); render(); toast('Deleted ' + ids.length + (ids.length === 1 ? ' chat' : ' chats') + '.', 'Undo', function () { S.chats = removed.concat(S.chats); save(); render(); }); },
  'new-folder': function () { var n = S.folders.length + 1; S.folders.push({ id: uid('f'), name: 'New folder ' + n }); save(); render(); toast('Added "New folder ' + n + '" to the sidebar.'); },
  /* settings */
  'settings-tab': function (el) { ui.settingsTab = el.dataset.v; render(); },
  'rules-again': function () { ui.modal = 'rules'; renderLayer(); }
};

/* ---------- Events ---------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act],[data-go]');
  if (ui.tip && !(el && el.dataset.act === 'open-ref')) { ui.tip = null; if (!el || el.dataset.act !== 'cite') renderLayer(); }
  if (ui.pop && !e.target.closest('.pop') && !(el && /-pop$|user-menu|prompts-quick/.test(el.dataset.act || ''))) { ui.pop = null; renderLayer(); if (!el) return; }
  if (!el) return;
  if (el.dataset.act === 'close-layer' && e.target !== el && e.target.closest('[data-stop]') && !e.target.closest('[data-stop] [data-act]')) return;
  if (el.tagName === 'A') e.preventDefault();
  if (el.disabled || el.getAttribute('aria-disabled') === 'true' && !A[el.dataset.act]) return;
  if (el.dataset.go) { closeLayers(); go(el.dataset.go); return; }
  var fn = A[el.dataset.act]; if (fn) fn(el, e);
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t.id === 'composer-input') {
    ui.composer = t.value; autosize();
    var s = $('[data-act="send"]'); if (s) s.disabled = !t.value.trim();
    var slash = /^\/\S*$/.test(t.value);
    if (slash && ui.pop !== 'slash') { ui.pop = 'slash'; ui.slashIndex = 0; renderLayer(); }
    else if (slash) renderLayer();
    else if (ui.pop === 'slash') { ui.pop = null; renderLayer(); }
  } else if (t.id === 'chat-q') { ui.chatQuery = t.value; render(); }
  else if (t.id === 'as-q') { ui.asQuery = t.value; render(); }
  else if (t.classList.contains('pf')) {
    ui.promptVals[t.dataset.k] = t.value;
    var p = prompt(ui.drawer.id), pv = $('#pprev');
    if (pv) pv.innerHTML = esc(p.tpl).replace(/\{([^}]+)\}/g, function (_, k) { var f = p.fields.find(function (x) { return x[0] === k; }); return '<b style="color:var(--orange-700)">' + esc(ui.promptVals[k] != null ? ui.promptVals[k] : (f ? f[1] : k)) + '</b>'; });
  } else if (t.classList.contains('na')) {
    ui.asForm[t.dataset.k] = t.value;
    var b = $('[data-act="na-publish"]'); if (b) b.disabled = !(ui.asForm.name.trim() && ui.asForm.instructions.trim());
  } else if (t.dataset && (t.dataset.claim || t.dataset.sec || t.hasAttribute('data-dtitle'))) {
    var d = draft(route()[1]); if (!d) return;
    if (t.dataset.claim) { var cl = d.claims.find(function (x) { return x.id === t.dataset.claim; }); if (cl) cl.text = t.textContent; }
    else if (t.dataset.sec) d.text[t.dataset.sec] = t.textContent;
    else d.title = t.textContent;
    save();
  }
});
document.addEventListener('change', function (e) { if (e.target.id === 'fr-ok') { var b = $('#fr-start'); if (b) b.disabled = !e.target.checked; } });
document.addEventListener('keydown', function (e) {
  var t = e.target;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && S.signedIn) { e.preventDefault(); A['search-chats'](); return; }
  if (e.key === 'Escape') {
    if (ui.pop === 'slash') { ui.pop = null; ui.composer = ''; render(); return; }
    if (ui.pop || ui.modal || ui.drawer || ui.tip) { if (S.signedIn && !S.accepted) return; closeLayers(); renderLayer(); return; }
    if (ui.streaming) stopStream();
    return;
  }
  if (t.id === 'composer-input') {
    if (ui.pop === 'slash') {
      var list = ui.slashList || [];
      if (e.key === 'ArrowDown') { e.preventDefault(); ui.slashIndex = (ui.slashIndex + 1) % Math.max(list.length, 1); renderLayer(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); ui.slashIndex = (ui.slashIndex - 1 + list.length) % Math.max(list.length, 1); renderLayer(); return; }
      if (e.key === 'Enter' && list.length) { e.preventDefault(); A['slash-pick']({ dataset: { id: list[ui.slashIndex].id } }); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!ui.streaming) send(ui.composer); }
  }
  if (t.id === 'ask-input' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askDoc(t.value); }
  if (t.classList && t.classList.contains('card') && t.getAttribute('role') === 'button' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); }
  if (t.dataset && t.dataset.claim && e.key === 'Enter') e.preventDefault();
});
window.addEventListener('hashchange', function () { ui.pop = null; ui.tip = null; ui.feedbackFor = null; if (route()[0] !== 'assistants') ui.asForm = null; render(); var m = $('.page'); if (m) m.scrollTop = 0; var sc = $('#scroll'); if (sc) sc.scrollTop = sc.scrollHeight; });
window.addEventListener('offline', function () { ui.offline = true; if (ui.streaming) stopStream(); render(); });
window.addEventListener('online', function () { ui.offline = false; render(); if (ui.queued) { var q = ui.queued; ui.queued = null; send(q.text, { chat: q.chatId ? chat(q.chatId) : null }); toast('Back online. Your message was sent.'); } });
window.addEventListener('resize', function () { if (ui.pop || ui.tip) { ui.tip = null; renderLayer(); } });

/* Open chats that were mid-stream when the page closed */
S.chats.forEach(function (c) { c.messages.forEach(function (m) { if (m.role === 'ai' && !m.done) { m.done = true; m.stopped = true; } }); });
if (!location.hash) location.replace(S.signedIn ? '#/home' : '#/signin');
render();
})();
