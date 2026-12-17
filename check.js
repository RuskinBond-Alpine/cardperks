#!/usr/bin/env node
// Data check for cardperks. Run: node check.js
// Loads app.js with a stub browser, then checks that:
//  1. every card ranked in "Which card?" exists and has full details
//     (line, fee, source link, rewards, perks, charges);
//  2. every time-limited offer has a valid end date: deadlines, ranked
//     reasons that sound time-limited, and card detail rows like "to 31 Jan 2027".
// Exits 1 if anything fails. Expired dates are warnings, not failures.
const fs = require('fs'), path = require('path'), vm = require('vm');

const stub = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : stub(), apply: () => stub() });
const ctx = { document: stub(), localStorage: { getItem: () => null, setItem() {} }, navigator: {}, location: { protocol: 'file:' }, console };
vm.createContext(ctx);
const src = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
vm.runInContext(src + '\n;globalThis.__data={CARDS,SPEND,S,deadlines};', ctx, { filename: 'app.js' });
const { CARDS, SPEND, S, deadlines } = ctx.__data;

const errors = [], warnings = [];
const byId = new Map(CARDS.map(c => [c.id, c]));
const today = new Date(); today.setHours(0, 0, 0, 0);
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const isRows = r => Array.isArray(r) && r.length > 0 && r.every(x => Array.isArray(x) && x.length === 2 && x[0] && x[1]);
const validIso = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); if (!m) return false; const d = new Date(+m[1], m[2] - 1, +m[3]); return d.getMonth() === m[2] - 1 && d.getDate() === +m[3]; };

// Duplicate ids would make picks ambiguous.
const seen = new Set();
for (const c of CARDS) { if (seen.has(c.id)) errors.push(`Duplicate card id "${c.id}"`); seen.add(c.id); }

// 1. Ranked cards have details.
const ranked = new Set();
for (const [cat, [, , list]] of Object.entries(SPEND)) {
  for (const entry of list) {
    const [id, why] = entry, c = byId.get(id), where = `${cat} → ${id}`;
    ranked.add(id);
    if (!c) { errors.push(`${where}: no card with this id`); continue; }
    if (!why) errors.push(`${where}: no reason given`);
    for (const k of ['line', 'fee']) if (!c[k]) errors.push(`${where}: card has no "${k}"`);
    if (!Array.isArray(c.source) || !c.source[0] || !/^https:\/\//.test(c.source[1] || '')) errors.push(`${where}: card has no https source link`);
    for (const k of ['rewards', 'perks', 'fees']) if (!isRows(c[k])) errors.push(`${where}: card "${k}" is missing or has empty rows`);
  }
}

// 2a. Ranked reasons that sound time-limited need an end date, and every date must be valid.
const TIMED = /\b(offer|until|till|ends?|limited time|0% forex)\b/i;
for (const [cat, [, , list]] of Object.entries(SPEND)) {
  for (const [id, why, end] of list) {
    const where = `${cat} → ${id}`;
    if (end !== undefined) {
      if (!validIso(end)) errors.push(`${where}: end date "${end}" is not a valid YYYY-MM-DD date`);
      else if (new Date(end + 'T00:00') < today) warnings.push(`${where}: offer ended ${end}; it is hidden from rankings`);
    } else if (TIMED.test(why || '')) errors.push(`${where}: reason "${why}" sounds time-limited but has no end date`);
  }
}

// 2b. Card detail rows that mention "to <date>" must name a real date.
// Rows still marked "Not confirmed" are flagged as warnings.
const DATED = /\bto (\d{1,2}) ([A-Z][a-z]{2}) (\d{4})\b/;
for (const c of CARDS) {
  if (!c.rewards) continue;
  for (const k of ['rewards', 'perks', 'fees']) for (const [a, b] of c[k]) {
    if (/not confirmed/i.test(b)) warnings.push(`${c.id} ${k} "${a}": still "${b}"`);
    const m = DATED.exec(`${a} ${b}`);
    if (!m) continue;
    const d = new Date(+m[3], MONTHS[m[2]], +m[1]);
    if (MONTHS[m[2]] === undefined || d.getDate() !== +m[1]) { errors.push(`${c.id} ${k} "${a}": "${m[0]}" is not a real date`); continue; }
    if (d < today) warnings.push(`${c.id} ${k} "${a}": ended ${m[1]} ${m[2]} ${m[3]}`);
  }
}

// 2c. Every deadline (with all detailed cards picked) has a real end date.
S.picked = CARDS.filter(c => c.rewards).map(c => c.id);
for (const d of deadlines()) {
  if (!d.title) errors.push(`Deadline ${d.id}: no title`);
  if (Object.prototype.toString.call(d.end) !== '[object Date]' || isNaN(d.end)) errors.push(`Deadline ${d.id}: no valid end date`);
  if (!byId.has(d.card)) errors.push(`Deadline ${d.id}: unknown card "${d.card}"`);
}

const detailed = CARDS.filter(c => c.rewards).length;
console.log(`Checked ${CARDS.length} cards (${detailed} with details), ${ranked.size} ranked, ${Object.keys(SPEND).length} spend categories.`);
for (const w of warnings) console.log('warning: ' + w);
for (const e of errors) console.log('error:   ' + e);
if (errors.length) { console.log(`${errors.length} problem(s) found.`); process.exit(1); }
console.log('All good.');
