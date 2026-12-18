#!/usr/bin/env node
// Data check for cardperks. Run: node check.js
// Loads data.js and app.js with a stub browser, then checks that:
//  1. every card ranked in "Which card?" (per category, or per merchant in its dropdown) exists, has full details and an about-% number,
//     and every category and merchant has a rank.js rule;
//     (line, fee, source link, rewards, perks, charges);
//  2. every time-limited offer has a valid date: each entry in OFFERS has
//     `until`, every {until}/{from} is a real YYYY-MM-DD date, and benefit rows
//     or ranked reasons that read as time-limited carry {until} or {from}.
// Exits 1 if anything fails. Expired offers and "Not confirmed" rows are warnings.
const fs = require('fs'), path = require('path'), vm = require('vm');

const stub = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : stub(), apply: () => stub() });
const ctx = { document: stub(), localStorage: { getItem: () => null, setItem() {} }, navigator: {}, location: { protocol: 'file:' }, console, TextEncoder, TextDecoder };
vm.createContext(ctx);
const src = ['data.js', 'cards-more.js', 'rank.js', 'logos.js', 'app.js'].map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n;\n');
vm.runInContext(src + '\n;globalThis.__data={CARDS,SPEND,OFFERS,TARGETS,S,deadlines,ics,MATCH};', ctx, { filename: 'data.js+app.js' });
const { CARDS, SPEND, OFFERS, TARGETS, S, deadlines, ics, MATCH } = ctx.__data;

const errors = [], warnings = [];
const byId = new Map(CARDS.map(c => [c.id, c]));
const pad = n => String(n).padStart(2, '0');
const t = new Date(), today = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
const validIso = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); if (!m) return false; const d = new Date(+m[1], m[2] - 1, +m[3]); return d.getMonth() === m[2] - 1 && d.getDate() === +m[3]; };
const isRows = r => Array.isArray(r) && r.length > 0 && r.every(x => Array.isArray(x) && x[0] && x[1]);
// Words that mean a benefit is time-limited and so needs an {until} date.
const TIMED = /\b(offer|until|till|ends?|limited time|0% forex|to \d{1,2} [A-Z][a-z]{2} \d{4})\b/i;

// Checks a {from, until} window. Returns true if it is well formed.
function checkWindow(w, where) {
  if (w === undefined) return true;
  if (typeof w !== 'object' || w === null || (!w.from && !w.until)) { errors.push(`${where}: date window must be {until:'YYYY-MM-DD'} or {from:'YYYY-MM-DD'}`); return false; }
  for (const k of ['from', 'until']) if (w[k] !== undefined && !validIso(w[k])) errors.push(`${where}: ${k} "${w[k]}" is not a real YYYY-MM-DD date`);
  if (w.from && w.until && w.from > w.until) errors.push(`${where}: from ${w.from} is after until ${w.until}`);
  if (w.until && validIso(w.until) && w.until < today) warnings.push(`${where}: ended ${w.until}, now hidden; consider removing it`);
  return true;
}

// Duplicate ids would make picks ambiguous.
const seen = new Set();
for (const c of CARDS) { if (seen.has(c.id)) errors.push(`Duplicate card id "${c.id}"`); seen.add(c.id); }

// Every listed card must show benefits: cards without them are removed from LIST, not shown empty.
for (const c of CARDS) if (!c.rewards) errors.push(`${c.name}: no benefits. Add them, or remove it from LIST in data.js`);

// 1. Ranked cards have details; ranked reasons that read as time-limited have a date.
const ranked = new Set();
// A category's list is either ranked picks, or {merchant: ranked picks} for its "Where?" dropdown.
const rankings = Object.entries(SPEND).flatMap(([cat, [, , all]]) => Array.isArray(all) ? [[cat, all]] : Object.entries(all).map(([m, l]) => [`${cat} (${m})`, l]));
for (const [cat, list] of rankings) {
  if (!Array.isArray(list) || !list.length) { errors.push(`${cat}: no ranked cards`); continue; }
  for (const [id, why, pct, win] of list) {
    const c = byId.get(id), where = `${cat} → ${id}`;
    ranked.add(id);
    if (!why) errors.push(`${where}: no reason given`);
    if (typeof pct !== 'number' || !isFinite(pct)) errors.push(`${where}: needs an about-% number after the reason`);
    if (checkWindow(win, where) && TIMED.test(why || '') && !(win && (win.until || win.from))) errors.push(`${where}: "${why}" reads as time-limited but has no {until} or {from} date`);
    if (!c) { errors.push(`${where}: no card with this id`); continue; }
    for (const k of ['line', 'fee']) if (!c[k]) errors.push(`${where}: card has no "${k}"`);
    if (!Array.isArray(c.source) || !c.source[0] || !/^https:\/\//.test(c.source[1] || '')) errors.push(`${where}: card has no https source link`);
    for (const k of ['rewards', 'perks', 'fees']) if (!isRows(c[k])) errors.push(`${where}: card "${k}" is missing or has empty rows`);
  }
}

// 1b. Every category and merchant has a rule in rank.js for placing the CardAdvisor cards.
for (const [cat, [, , all]] of Object.entries(SPEND)) {
  if (cat === 'Foreign Travel') continue;
  if (Array.isArray(all)) { if (!MATCH[cat]) errors.push(`${cat}: no rule in rank.js MATCH, so only the hand-written picks rank`); }
  else for (const m of Object.keys(all)) if (!(MATCH[cat] || {})[m]) errors.push(`${cat} (${m}): no rule in rank.js MATCH, so only the hand-written picks rank`);
}
const unranked = CARDS.filter(c => c.rewards && !ranked.has(c.id)).map(c => c.name);
if (unranked.length) warnings.push(`Not ranked in any category (they earn nothing there): ${unranked.join(', ')}`);

// 2a. Benefit rows: valid windows, and dated-sounding rows carry {until}.
for (const c of CARDS) {
  if (!c.rewards) continue;
  for (const k of ['rewards', 'perks', 'fees']) for (const [a, b, win] of c[k] || []) {
    const where = `${c.id} ${k} "${a}"`;
    if (/not confirmed/i.test(b)) warnings.push(`${where}: still "${b}"`);
    if (checkWindow(win, where) && TIMED.test(`${a} ${b}`) && !(win && (win.until || win.from))) errors.push(`${where}: "${b}" reads as time-limited but has no {until} or {from} date`);
  }
}

// 2b. OFFERS: each needs a known card, an id, a title and a real end date.
const offerIds = new Set();
for (const o of OFFERS) {
  const where = `Offer ${o.id || '(no id)'}`;
  if (!o.id) errors.push(`${where}: no id`); else if (offerIds.has(o.id)) errors.push(`${where}: duplicate id`); else offerIds.add(o.id);
  if (!o.title) errors.push(`${where}: no title`);
  if (!byId.has(o.card)) errors.push(`${where}: unknown card "${o.card}"`);
  if (!o.until) errors.push(`${where}: no until date`); else checkWindow({ until: o.until, from: o.from }, where);
}

// 2c. TARGETS (recurring spend goals): known card, a title and a supported period.
for (const g of TARGETS) {
  const where = `Target ${g.card} ${g.title || '(no title)'}`;
  if (!byId.has(g.card)) errors.push(`${where}: unknown card "${g.card}"`);
  if (!g.title) errors.push(`${where}: no title`);
  if (!['month', 'quarter'].includes(g.every)) errors.push(`${where}: every must be 'month' or 'quarter', not "${g.every}"`);
}

// 2d. Every deadline the app builds (with all detailed cards picked) has a real end date.
S.picked = CARDS.filter(c => c.rewards).map(c => c.id);
for (const d of deadlines()) {
  if (Object.prototype.toString.call(d.end) !== '[object Date]' || isNaN(d.end)) errors.push(`Deadline ${d.id}: no valid end date`);
}
try { const cal = ics(); if (cal && !/^BEGIN:VCALENDAR[\s\S]*END:VCALENDAR\s*$/.test(cal)) errors.push('Calendar file is not a complete VCALENDAR'); }
catch (e) { errors.push(`Calendar file fails to build: ${e.message}`); }

const detailed = CARDS.filter(c => c.rewards).length;
console.log(`Checked ${CARDS.length} cards (${detailed} with details), ${ranked.size} ranked, ${Object.keys(SPEND).length} spend categories (${rankings.length} rankings with merchants), ${OFFERS.length} offers, ${TARGETS.length} spend targets.`);
for (const w of warnings) console.log('warning: ' + w);
for (const e of errors) console.log('error:   ' + e);
if (errors.length) { console.log(`${errors.length} problem(s) found.`); process.exit(1); }
console.log('All good.');
