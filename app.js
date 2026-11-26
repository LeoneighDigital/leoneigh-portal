/* ══════════════════════════════════════════════════════════════
   AUTH — decorative gate, NOT security.
   Real security is handled by Cloudflare Access at the edge.
   ══════════════════════════════════════════════════════════════ */

const AUTH = {
  password: 'leoneigh-demo',        // ← change this
  key:      'leoneigh.auth',
};

/* Set false to make the ledger read-only for prospects. */
const DEMO_INTERACTIVE = true;

function isAuthed() {
  try { return sessionStorage.getItem(AUTH.key) === '1'; }
  catch (err) { return false; }
}

function setAuthed(v) {
  try {
    if (v) sessionStorage.setItem(AUTH.key, '1');
    else   sessionStorage.removeItem(AUTH.key);
  } catch (err) { /* private mode — degrade to per-page memory */ }
}

/* ══════════════════════════════════════════════════════════════
   SEED DATA — two demo tenancies
   ══════════════════════════════════════════════════════════════ */

const SEED_CLIENTS = [
  {
    kind: 'demo',
    id: 'studio-a',
    name: 'Studio A',
    city: 'San Francisco',
    ref: 'SA-041',
    engagement: 'Product Engineering · Retainer',
    started: 'Mar 2024',
    tzId: 'America/Los_Angeles',
    contact: 'Production Desk',
    sla: '4h response',

    sprint: {
      code: 'SPRINT 04',
      title: 'RBAC & Webhook Migration',
      start: 'Mar 04',
      end: 'Mar 17',
      day: 7,
      total: 14,
      progress: 52,
      milestones: [
        { name: 'Role schema + policy layer', pct: 100, state: 'done' },
        { name: 'Webhook retry queue', pct: 64, state: 'active' },
        { name: 'Staging cutover', pct: 0, state: 'queued' },
        { name: 'Load test + client signoff', pct: 0, state: 'queued' }
      ]
    },

    retainer: {
      cycle: 'Mar 01 — Mar 31',
      total: 120,
      used: 74.5,
      committed: 12,
      rollover: 18,
      rolloverExpiry: 'Mar 31',
      rows: [
        { k: 'Engineering', alloc: 80, used: 54 },
        { k: 'Design', alloc: 20, used: 8.5 },
        { k: 'PM / Strategy', alloc: 12, used: 8 },
        { k: 'QA', alloc: 8, used: 4 }
      ]
    },

    deliverables: [
      { id: '#412', title: 'Role permission matrix schema', type: 'PR', owner: 'Production Desk', date: 'MAR 12', status: 'IN PRODUCTION' },
      { id: '#418', title: 'Webhook retry backoff + jitter', type: 'PR', owner: 'Front-End Systems', date: 'MAR 11', status: 'REVIEW' },
      { id: '#421', title: 'Staging seed fixtures', type: 'PR', owner: 'Front-End Systems', date: 'MAR 09', status: 'DEPLOYED' },
      { id: '#425', title: 'RBAC audit + threat notes', type: 'DOC', owner: 'Production Desk', date: 'MAR 07', status: 'DEPLOYED' },
      { id: '#429', title: 'Webhook dead-letter queue', type: 'PR', owner: 'Performance QA', date: 'MAR 12', status: 'REVIEW' },
      { id: '#431', title: 'Migration rollback plan', type: 'RFC', owner: 'Accounts', date: 'MAR 06', status: 'QUEUED' }
    ],

    feed: [
      {
        type: 'DISPATCH', date: 'MAR 12', time: '09:41', by: 'Front-End Systems',
        title: 'Webhook retry semantics locked',
        body: 'Backoff now caps at six attempts with jitter between 2s and 240s. The dead-letter queue drains to the ops webhook. No client-side change required.'
      },
      {
        type: 'RECAP', date: 'MAR 11', time: '17:20', by: 'Production Desk',
        title: 'Week 10 async recap',
        body: 'Sprint 04 midpoint review: RBAC schema walkthrough, retry queue demo, and the revised staging cutover window.',
        video: { dur: '06:12', chapters: 14 }
      },
      {
        type: 'DECISION', date: 'MAR 10', time: '11:05', by: 'DEC-014',
        title: 'Retry ceiling set to 6 attempts',
        body: 'Locked after the Mar 09 review. Rejected alternative of 3 attempts (insufficient for partner webhooks). Supersedes DEC-011.'
      },
      {
        type: 'DISPATCH', date: 'MAR 08', time: '14:32', by: 'Performance QA',
        title: 'Staging cutover moved to Mar 16',
        body: 'Client UAT window shifted by two days to accommodate the webhook migration freeze. No impact on the Mar 17 sprint close.'
      },
      {
        type: 'DISPATCH', date: 'MAR 04', time: '10:15', by: 'Accounts',
        title: 'Sprint 04 scope confirmed',
        body: 'RBAC and webhook migration only. The token pipeline work defers to Sprint 05 per the Feb 28 planning note.'
      }
    ],

    decisions: [
      { id: 'DEC-014', title: 'Retry ceiling set to 6 attempts', meta: 'MAR 10 · Front-End Systems', state: 'LOCKED' },
      { id: 'DEC-012', title: 'RBAC roles scoped per workspace', meta: 'MAR 06 · Production Desk', state: 'LOCKED' },
      { id: 'DEC-011', title: 'Retry ceiling set to 3 attempts', meta: 'FEB 27 · superseded', state: 'SUPERSEDED' }
    ],

    facts: [
      { k: 'NEXT REVIEW', v: 'MAR 17' },
      { k: 'INVOICE CYCLE', v: 'MONTHLY' },
      { k: 'ENV', v: 'STAGING · LIVE' },
      { k: 'SEATS', v: '8 ACTIVE' }
    ]
  },

  {
    kind: 'demo',
    id: 'foundry-c',
    name: 'Foundry C',
    city: 'Berlin',
    ref: 'FC-002',
    engagement: 'Platform Migration · Project',
    started: 'Jan 2026',
    tzId: 'Europe/Berlin',
    contact: 'Platform Desk',
    sla: '2h response',

    sprint: {
      code: 'SPRINT 02',
      title: 'Data Layer Cutover',
      start: 'Mar 02',
      end: 'Mar 15',
      day: 11,
      total: 14,
      progress: 79,
      milestones: [
        { name: 'Schema parity validation', pct: 100, state: 'done' },
        { name: 'Dual-write shadow traffic', pct: 100, state: 'done' },
        { name: 'Read path cutover', pct: 71, state: 'active' },
        { name: 'Legacy decommission', pct: 0, state: 'queued' }
      ]
    },

    retainer: {
      cycle: 'Mar 01 — Mar 31',
      total: 160,
      used: 131,
      committed: 14,
      rollover: 0,
      rolloverExpiry: '—',
      rows: [
        { k: 'Platform', alloc: 90, used: 78 },
        { k: 'Data Eng', alloc: 40, used: 33 },
        { k: 'QA', alloc: 20, used: 14 },
        { k: 'PM / Strategy', alloc: 10, used: 6 }
      ]
    },

    deliverables: [
      { id: '#092', title: 'Read path cutover runbook', type: 'DOC', owner: 'Platform Desk', date: 'MAR 13', status: 'IN PRODUCTION' },
      { id: '#096', title: 'Dual-write reconciliation job', type: 'PR', owner: 'Data Desk', date: 'MAR 13', status: 'REVIEW' },
      { id: '#099', title: 'Replica lag alerting', type: 'PR', owner: 'Infra Desk', date: 'MAR 12', status: 'DEPLOYED' },
      { id: '#101', title: 'Legacy table freeze manifest', type: 'RFC', owner: 'Data Desk', date: 'MAR 11', status: 'QUEUED' },
      { id: '#104', title: 'Cutover rehearsal transcript', type: 'DOC', owner: 'Platform Desk', date: 'MAR 12', status: 'DEPLOYED' }
    ],

    feed: [
      {
        type: 'DISPATCH', date: 'MAR 13', time: '08:52', by: 'Platform Desk',
        title: 'Cutover rehearsal passed',
        body: 'Full rehearsal completed in 41 minutes against a production snapshot. Two reconciliation gaps found and patched before the runbook freeze.'
      },
      {
        type: 'RECAP', date: 'MAR 12', time: '18:10', by: 'Platform Desk',
        title: 'Week 10 async recap',
        body: 'Rehearsal results, dual-write metrics, and the legacy decommission sequence.',
        video: { dur: '08:31', chapters: 17 }
      },
      {
        type: 'DECISION', date: 'MAR 11', time: '12:30', by: 'DEC-007',
        title: 'Dual-write window extended to 72h',
        body: 'Extended from 24h after the lag analysis. Rejected the shorter window due to replica warm-up variance across regions.'
      },
      {
        type: 'DISPATCH', date: 'MAR 09', time: '15:47', by: 'Infra Desk',
        title: 'Read replica lag resolved',
        body: 'Root cause was a missing composite index on the events table. Lag is back under 200ms across all three regions.'
      }
    ],

    decisions: [
      { id: 'DEC-007', title: 'Dual-write window extended to 72h', meta: 'MAR 11 · Platform Desk', state: 'LOCKED' },
      { id: 'DEC-005', title: 'Cutover runs region-by-region', meta: 'MAR 04 · Platform Desk', state: 'LOCKED' },
      { id: 'DEC-003', title: 'Legacy decommission waits 14 days', meta: 'FEB 28 · Platform Desk', state: 'LOCKED' }
    ],

    facts: [
      { k: 'NEXT REVIEW', v: 'MAR 15' },
      { k: 'INVOICE CYCLE', v: 'MILESTONE' },
      { k: 'ENV', v: 'PROD · EU-CENTRAL' },
      { k: 'SEATS', v: '11 ACTIVE' }
    ]
  }
];

/* ══════════════════════════════════════════════════════════════
   PERSISTENCE
   ══════════════════════════════════════════════════════════════ */

const STORE_KEY = 'leoneigh.portal';
const SCHEMA_VERSION = 1;

let CLIENTS = [];
let revisionsLeft = {}; // key: `${clientId}::${deliverableId}`

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.clients)) return null;
    return parsed;
  } catch (err) {
    return null;
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      version: SCHEMA_VERSION,
      clients: CLIENTS,
      revisionsLeft
    }));
  } catch (err) {
    /* quota exceeded or private mode */
  }
}

function resetStore() {
  if (!confirm('Reset demo data? This clears approvals, revisions, and dispatch entries for all tenants.')) return;
  CLIENTS = JSON.parse(JSON.stringify(SEED_CLIENTS));
  revisionsLeft = {};
  state.client = CLIENTS[0].id;
  state.filter = 'ALL';
  saveStore();
  renderSwitcher();
  render();
}

/* ══════════════════════════════════════════════════════════════
   STATE + HELPERS
   ══════════════════════════════════════════════════════════════ */

const state = { client: 'studio-a', filter: 'ALL' };

let recapOpener;

const $   = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const fmt = n => Number.isInteger(n) ? n.toFixed(1) : String(n);
const esc = s => String(s).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

const revKey = (clientId, id) => `${clientId}::${id}`;

function statusKey(s) {
  return {
    'IN PRODUCTION': 'production',
    'DEPLOYED': 'deployed',
    'REVIEW': 'review',
    'QUEUED': 'queued'
  }[s] || 'queued';
}

function currentClient() {
  return CLIENTS.find(x => x.id === state.client);
}

function ensureRevisionState(c) {
  c.deliverables.forEach(d => {
    if (d.status === 'REVIEW' || d.status === 'IN PRODUCTION') {
      const k = revKey(c.id, d.id);
      if (revisionsLeft[k] === undefined) revisionsLeft[k] = 2;
    }
  });
}

function nextDecisionId(c) {
  const nums = c.decisions
    .map(d => Number((String(d.id).match(/^DEC-(\d+)$/) || [])[1]))
    .filter(Number.isFinite);
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `DEC-${String(next).padStart(3, '0')}`;
}

function logDispatch(c, entry) {
  c.feed.unshift({
    type: entry.type || 'DISPATCH',
    date: entry.date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase(),
    time: entry.time || new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    by: entry.by || 'Production Desk',
    title: entry.title,
    body: entry.body,
    video: entry.video
  });
}

function logDecision(c, entry) {
  c.decisions.unshift({
    id: entry.id || nextDecisionId(c),
    title: entry.title,
    meta: entry.meta || `${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase()} · ${entry.by || 'Production Desk'}`,
    state: entry.state || 'LOCKED'
  });
}

/* ══════════════════════════════════════════════════════════════
   RENDERERS
   ══════════════════════════════════════════════════════════════ */

function tenantButton(c, idx) {
  const active = c.id === state.client;
  return `
    <button class="tenant${active ? ' is-active' : ''}" data-id="${esc(c.id)}"
      aria-current="${active ? 'true' : 'false'}">
      <span class="t-idx">${pad(idx + 1)}</span>
      <span class="t-body">
        <span class="t-name">${esc(c.name)}</span>
        <span class="t-city">${esc(c.city)}</span>
      </span>
    </button>`;
}

function renderSwitcher() {
  const groups = [
    { label: 'DEMO TENANTS', items: CLIENTS.filter(c => c.kind === 'demo') },
    { label: 'CLIENTS',      items: CLIENTS.filter(c => c.kind !== 'demo') }
  ].filter(g => g.items.length);

  const multi = groups.length > 1;
  let idx = 0;

  $('switcher').innerHTML = groups.map(g => `
    ${multi ? `<div class="rail-group-label">${g.label}</div>` : ''}
    ${g.items.map(c => tenantButton(c, idx++)).join('')}
  `).join('');
}

function renderMasthead(c) {
  const demoStrip = c.kind === 'demo' ? `
    <div class="demo-strip" role="note">
      <span class="ds-dot"></span>
      DEMO WORKSPACE · ILLUSTRATIVE DATA · NOT A LIVE ENGAGEMENT
    </div>` : '';

  $('masthead').innerHTML = `
    ${demoStrip}
    <div class="mh-kicker">
      <span class="mk-dot"></span>ACTIVE ENGAGEMENT
      <span class="mk-sep">/</span>REF ${esc(c.ref)}
    </div>
    <h1 class="mh-name">${esc(c.name)}</h1>
    <div class="mh-sub">${esc(c.engagement)}<span class="dot-sep">·</span>${esc(c.city)}</div>
    <div class="mh-meta">
      <div class="mm"><span>STARTED</span><b>${esc(c.started)}</b></div>
      <div class="mm"><span>LOCAL TIME</span><b data-tz="${esc(c.tzId)}">—</b></div>
      <div class="mm"><span>CONTACT</span><b>${esc(c.contact)}</b></div>
      <div class="mm"><span>SLA</span><b>${esc(c.sla)}</b></div>
    </div>
  `;
}

function renderSprint(c) {
  const s = c.sprint;

  const segs = Array.from({ length: s.total }, (_, i) => {
    const cls = i < s.day - 1 ? 'past' : i === s.day - 1 ? 'now' : 'future';
    return `<i class="seg ${cls}"></i>`;
  }).join('');

  const rows = s.milestones.map((m, i) => `
    <div class="ms-row ${m.state}">
      <span class="ms-idx">${pad(i + 1)}</span>
      <span class="ms-name">${esc(m.name)}</span>
      <span class="ms-bar"><i style="width:${m.pct}%"></i></span>
      <span class="ms-state">${
        m.state === 'done' ? 'COMPLETE'
        : m.state === 'active' ? m.pct + '% IN FLIGHT'
        : 'QUEUED'
      }</span>
    </div>
  `).join('');

  $('sprintBlock').innerHTML = `
    <div class="rubric">
      <span class="rub-num">01</span>
      <span class="rub-title">SPRINT TELEMETRY</span>
      <span class="rub-meta">DAY ${pad(s.day)} / ${pad(s.total)}</span>
    </div>

    <div class="sprint-grid">
      <div>
        <div class="sg-code">${esc(s.code)}</div>
        <h2 class="sg-title">${esc(s.title)}</h2>
        <div class="sg-dates">${esc(s.start)} — ${esc(s.end)} · BI-WEEKLY CYCLE</div>
      </div>
      <div class="sg-figure">
        <div class="fig-num">${s.progress}<span>%</span></div>
        <div class="fig-label">CYCLE COMPLETE</div>
      </div>
    </div>

    <div class="day-track" style="grid-template-columns:repeat(${s.total},1fr)">${segs}</div>
    <div class="day-legend">
      <span><b>${pad(s.day)}</b> DAYS ELAPSED</span>
      <span><b>${pad(s.total - s.day)}</b> REMAINING</span>
    </div>

    <div class="milestones">${rows}</div>
  `;
}

function renderRetainer(c) {
  const r = c.retainer;
  const pct = Math.round((r.used / r.total) * 100);
  const avail = r.total - r.used - r.committed;
  const overCommitted = avail < 0;

  const uw = Math.min(100, (r.used / r.total) * 100);
  const cw = Math.min(100 - uw, (r.committed / r.total) * 100);
  const aw = Math.max(0, 100 - uw - cw);

  const rows = r.rows.map(row => `
    <div class="led-row">
      <span class="led-k">${esc(row.k)}</span>
      <span class="led-dots"></span>
      <span class="led-v"><b>${fmt(row.used)}</b> / ${fmt(row.alloc)}</span>
    </div>
  `).join('');

  $('retainerBlock').innerHTML = `
    <div class="rubric">
      <span class="rub-num">02</span>
      <span class="rub-title">RETAINER BURN</span>
      <span class="rub-meta">${esc(r.cycle)}</span>
    </div>

    <div class="ret-top">
      <div class="ret-figure">
        <span class="rf-big">${fmt(r.used)}</span>
        <span class="rf-den">/ ${fmt(r.total)} HRS</span>
      </div>
      <div class="ret-pct-block">
        <div class="rp-num">${pct}%</div>
        <div class="rp-label">CONSUMED</div>
      </div>
    </div>

    <div class="alloc-bar">
      <i class="a-used" style="width:${uw}%"></i>
      <i class="a-commit" style="width:${cw}%"></i>
      <i class="a-avail" style="width:${aw}%"></i>
    </div>
    <div class="alloc-key">
      <span><b style="background:var(--red)"></b>CONSUMED</span>
      <span><b style="background:#6e6a62"></b>COMMITTED</span>
      <span><b style="background:var(--line)"></b>AVAILABLE</span>
    </div>

    <div class="ledger">${rows}</div>

    <div class="ret-foot">
      <div><span>ROLLOVER RESERVE</span><b class="accent">+${fmt(r.rollover)} HRS</b></div>
      <div><span>EXPIRES</span><b>${esc(r.rolloverExpiry)}</b></div>
      <div>
        <span>AVAILABLE</span>
        <b class="${overCommitted ? 'warn' : ''}">${fmt(avail)} HRS${overCommitted ? ' · OVER-COMMITTED' : ''}</b>
      </div>
    </div>
  `;
}

function renderLedger(c) {
  const rows = c.deliverables.map(d => {
    const canAct = d.status === 'REVIEW' || d.status === 'IN PRODUCTION';
    const left = revisionsLeft[revKey(c.id, d.id)];
    const actions = canAct ? `
      <div class="dl-actions">
        <button class="dl-btn dl-btn-approve" data-approve="${esc(d.id)}" title="Approve deliverable" aria-label="Approve ${esc(d.id)}">✓</button>
        <button class="dl-btn dl-btn-revise" data-revise="${esc(d.id)}" title="Request revision" aria-label="Request revision for ${esc(d.id)}"
          ${left === 0 ? 'disabled' : ''}>
          ${left === 0 ? '0' : left}
        </button>
      </div>
    ` : '<div class="dl-actions"></div>';

    return `
    <div class="dl-row">
      <span class="dl-id">${esc(d.id)}</span>
      <span class="dl-title">${esc(d.title)}</span>
      <span class="dl-type">${esc(d.type)}</span>
      <span class="dl-owner">${esc(d.owner)}</span>
      <span class="dl-date">${esc(d.date)}</span>
      <span class="dl-status st-${statusKey(d.status)}"><i></i>${esc(d.status)}</span>
      ${actions}
    </div>
  `;
  }).join('');

  $('ledgerBlock').innerHTML = `
    <div class="rubric">
      <span class="rub-num">03</span>
      <span class="rub-title">DELIVERABLE LEDGER</span>
      <span class="rub-meta">${pad(c.deliverables.length)} ENTRIES</span>
    </div>

    <div class="dl-head">
      <span>ID</span>
      <span>DELIVERABLE</span>
      <span>TYPE</span>
      <span>OWNER</span>
      <span>UPDATED</span>
      <span>STATUS</span>
      <span></span>
    </div>
    ${rows}
  `;
}

function renderFeed(c) {
  const filters = ['ALL', 'DISPATCH', 'RECAP', 'DECISION'];

  const chips = filters.map(f =>
    `<button data-filter="${f}" class="${state.filter === f ? 'on' : ''}">${f}</button>`
  ).join('');

  const items = c.feed
    .filter(e => state.filter === 'ALL' || e.type === state.filter)
    .map(e => {
      const recap = e.video ? `
        <div class="recap" data-recap="${esc(e.title)}" role="button" tabindex="0"
             aria-label="Open async recap: ${esc(e.title)}">
          <div class="recap-play"><span></span></div>
          <div class="recap-meta">
            <div class="recap-t">${esc(e.title)}</div>
            <div class="recap-s">${e.video.chapters} CHAPTERS · TRANSCRIPT ATTACHED</div>
          </div>
          <div class="recap-dur">${esc(e.video.dur)}</div>
        </div>
      ` : '';

      return `
        <article class="entry ${e.type === 'DECISION' ? 'decision' : ''}">
          <div class="e-time">
            <div class="e-date">${esc(e.date)}</div>
            <div class="e-hh">${esc(e.time)}</div>
          </div>
          <div class="e-body">
            <div class="e-head">
              <span class="e-type">${esc(e.type)}</span>
              <span class="e-by">${esc(e.by)}</span>
            </div>
            <h3 class="e-title">${esc(e.title)}</h3>
            <p class="e-text">${esc(e.body)}</p>
            ${recap}
          </div>
        </article>
      `;
    }).join('') || `
      <div class="entry">
        <div class="e-time"></div>
        <div class="e-body"><p class="e-text">No entries for this filter.</p></div>
      </div>
    `;

  $('feedBlock').innerHTML = `
    <div class="rubric">
      <span class="rub-num">04</span>
      <span class="rub-title">DISPATCH LOG</span>
      <div class="filters">${chips}</div>
    </div>
    <div class="timeline">${items}</div>
  `;
}

function renderRegister(c) {
  const rows = c.decisions.map(d => `
    <div class="reg-row ${d.state === 'SUPERSEDED' ? 'superseded' : ''}">
      <div class="reg-top">
        <span class="reg-id">${esc(d.id)}</span>
        <span class="reg-state">${esc(d.state)}</span>
      </div>
      <div class="reg-title">${esc(d.title)}</div>
      <div class="reg-meta">${esc(d.meta)}</div>
    </div>
  `).join('');

  const facts = c.facts.map(f => `
    <div><span>${esc(f.k)}</span><b>${esc(f.v)}</b></div>
  `).join('');

  $('registerBlock').innerHTML = `
    <div class="rubric">
      <span class="rub-num">05</span>
      <span class="rub-title">DECISION REGISTER</span>
      <span class="rub-meta">${pad(c.decisions.length)} ENTRIES</span>
    </div>
    <div class="reg">${rows}</div>
    <div class="facts">${facts}</div>
  `;
}

/* ══════════════════════════════════════════════════════════════
   CLOCK
   ══════════════════════════════════════════════════════════════ */

function tick() {
  document.querySelectorAll('[data-tz]').forEach(el => {
    try {
      el.textContent = new Date().toLocaleTimeString('en-GB', {
        timeZone: el.dataset.tz,
        hour12: false
      });
    } catch (err) {
      el.textContent = '—';
    }
  });
}

/* ══════════════════════════════════════════════════════════════
   MASTER RENDER
   ══════════════════════════════════════════════════════════════ */

function render() {
  const c = currentClient();
  if (!c) return;
  ensureRevisionState(c);
  renderMasthead(c);
  renderSprint(c);
  renderRetainer(c);
  renderLedger(c);
  renderFeed(c);
  renderRegister(c);
  tick();
}

/* ══════════════════════════════════════════════════════════════
   MUTATIONS
   ══════════════════════════════════════════════════════════════ */

function handleApprove(id) {
  const c = currentClient();
  if (c.kind === 'demo' && !DEMO_INTERACTIVE) return;
  const d = c.deliverables.find(x => x.id === id);
  if (!d || (d.status !== 'REVIEW' && d.status !== 'IN PRODUCTION')) return;

  d.status = 'DEPLOYED';
  d.date = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase();
  logDispatch(c, {
    title: `Deliverable ${d.id} approved`,
    body: `Client signed off on "${d.title}". Deployment confirmed by ${d.owner}.`,
    by: 'Client Sign-off'
  });
  saveStore();
  render();
}

function handleRevise(id) {
  const c = currentClient();
  if (c.kind === 'demo' && !DEMO_INTERACTIVE) return;
  const d = c.deliverables.find(x => x.id === id);
  if (!d || (d.status !== 'REVIEW' && d.status !== 'IN PRODUCTION')) return;

  const k = revKey(c.id, d.id);
  if (revisionsLeft[k] === undefined) revisionsLeft[k] = 2;
  if (revisionsLeft[k] <= 0) return;

  revisionsLeft[k] -= 1;
  logDispatch(c, {
    title: `Revision requested on ${d.id}`,
    body: `Client requested revision of "${d.title}". ${revisionsLeft[k]} revision(s) remaining in this cycle.`,
    by: 'Client Sign-off'
  });
  saveStore();
  render();
}

/* ══════════════════════════════════════════════════════════════
   RECAP DRAWER + FOCUS TRAP
   ══════════════════════════════════════════════════════════════ */

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function getFocusable(el) {
  return [...el.querySelectorAll(FOCUSABLE)].filter(n => !n.disabled && n.offsetParent !== null);
}

function openRecap(title) {
  const c = currentClient();
  const entry = c.feed.find(e => e.video && e.title === title);
  if (!entry) return;

  const drawer = $('recapDrawer');
  recapOpener = document.activeElement;
  drawer.querySelector('.rd-title').textContent = title;
  drawer.querySelector('.rd-meta').textContent =
    `${entry.video.dur} · ${entry.video.chapters} chapters · ${entry.by}`;
  drawer.hidden = false;
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  drawer.querySelector('.rd-x').focus();
}

function closeRecap() {
  const drawer = $('recapDrawer');
  if (drawer.hidden) return;
  drawer.hidden = true;
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (recapOpener) recapOpener.focus();
}

/* ══════════════════════════════════════════════════════════════
   GATE + SESSION
   ══════════════════════════════════════════════════════════════ */

let started = false;
let clockId;

function startApp() {
  if (started) return;
  started = true;
  renderSwitcher();
  render();
  clockId = setInterval(tick, 1000);
}

function showGate() {
  const gate = $('gate');
  $('app').hidden = true;
  gate.hidden = false;
  $('gatePassword').value = '';
  $('gateError').hidden = true;
  $('gatePassword').focus();
}

function unlockApp() {
  setAuthed(true);
  $('gate').hidden = true;
  $('app').hidden = false;
  startApp();
}

function lockOut() {
  setAuthed(false);
  started = false;
  clearInterval(clockId);
  state.filter = 'ALL';
  showGate();
}

/* ══════════════════════════════════════════════════════════════
   EVENTS
   ══════════════════════════════════════════════════════════════ */

$('switcher').addEventListener('click', e => {
  const tab = e.target.closest('.tenant');
  if (!tab || tab.dataset.id === state.client) return;
  state.client = tab.dataset.id;
  state.filter = 'ALL';
  renderSwitcher();
  render();
});

$('feedBlock').addEventListener('click', e => {
  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) {
    state.filter = filterBtn.dataset.filter;
    renderFeed(currentClient());
    return;
  }
  const recap = e.target.closest('[data-recap]');
  if (recap) openRecap(recap.dataset.recap);
});

$('feedBlock').addEventListener('keydown', e => {
  const recap = e.target.closest('[data-recap]');
  if (recap && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    openRecap(recap.dataset.recap);
  }
});

$('ledgerBlock').addEventListener('click', e => {
  const approve = e.target.closest('[data-approve]');
  if (approve) return handleApprove(approve.dataset.approve);
  const revise = e.target.closest('[data-revise]');
  if (revise) return handleRevise(revise.dataset.revise);
});

document.addEventListener('keydown', e => {
  const drawer = $('recapDrawer');
  if (drawer.hidden) return;

  if (e.key === 'Escape') { closeRecap(); return; }
  if (e.key !== 'Tab') return;

  const focusables = getFocusable(drawer);
  if (!focusables.length) { e.preventDefault(); return; }

  const first = focusables[0];
  const last  = focusables[focusables.length - 1];

  if (!drawer.contains(document.activeElement)) {
    e.preventDefault();
    first.focus();
    return;
  }
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

$('recapDrawer').addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeRecap();
});

$('resetDemo').addEventListener('click', resetStore);
$('lockBtn').addEventListener('click', lockOut);

$('gateForm').addEventListener('submit', e => {
  e.preventDefault();
  const gate = $('gate');
  if ($('gatePassword').value === AUTH.password) {
    unlockApp();
  } else {
    $('gateError').textContent = 'INCORRECT PASSWORD · TRY AGAIN';
    $('gateError').hidden = false;
    gate.classList.add('is-shaking');
    setTimeout(() => gate.classList.remove('is-shaking'), 340);
    $('gatePassword').select();
  }
});

/* ══════════════════════════════════════════════════════════════
   BOOT
   ══════════════════════════════════════════════════════════════ */

(function boot() {
  const loaded = loadStore();
  if (loaded) {
    CLIENTS = loaded.clients;
    revisionsLeft = loaded.revisionsLeft || {};
  } else {
    CLIENTS = JSON.parse(JSON.stringify(SEED_CLIENTS));
    revisionsLeft = {};
    saveStore();
  }

  if (!CLIENTS.find(c => c.id === state.client)) {
    state.client = CLIENTS[0].id;
  }

  if (isAuthed()) {
    $('gate').hidden = true;
    $('app').hidden = false;
    startApp();
  } else {
    showGate();
  }
})();