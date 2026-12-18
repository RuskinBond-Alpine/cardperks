#!/usr/bin/env node
// Builds cards-more.js: benefits for the cards in data.js LIST that have no hand-written details,
// from CardAdvisor's open dataset (CC BY 4.0, https://cardadvisor.in/data).
//
// Run:  node tools/import-cardadvisor.js            (downloads cards.json and lounges.json)
//       node tools/import-cardadvisor.js DIR        (reads DIR/cards.json and DIR/lounges.json)
// Then: node check.js
//
// Hand-written cards in data.js CARDS always win: cards-more.js only fills in the rest.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

// Names in LIST that CardAdvisor spells differently.
const RENAME = {
  'Doctor’s SBI Card (with IMA)': "Doctor's SBI Card (in Association with IMA)",
  'super.money superCard': 'super.money superCard (Utkarsh SFB)',
  'YES Bank RESERV (was First Exclusive)': 'YES First Exclusive Credit Card (now YES Bank RESERV)',
};

const CAT = {
  DEFAULT: 'Other eligible spends', ONLINE_SHOPPING: 'Online shopping', TRAVEL: 'Travel', DINING: 'Dining', GROCERY: 'Grocery',
  UTILITY_BILLS: 'Bills, utilities', INSURANCE: 'Insurance', INTERNATIONAL: 'International spends', GOVERNMENT: 'Government, tax',
  EDUCATION: 'Education', FUEL: 'Fuel', RENT: 'Rent', TOLLS: 'Tolls', OTT_SUBSCRIPTIONS: 'OTT subscriptions', WALLET: 'Wallet loads',
  EMI: 'EMI', GIFT_CARDS: 'Gift cards',
};
const KIND = { CASHBACK: 'cashback', REWARD_POINTS: 'in points', AIRLINE_MILES: 'in miles', HOTEL_POINTS: 'in hotel points' };
const PERK = {
  MILESTONE_BONUS: 'Milestone bonus', FUEL_WAIVER: 'Fuel surcharge waiver', MOVIE_TICKET: 'Movie offers', INSURANCE: 'Insurance cover',
  CONCIERGE: 'Concierge', GOLF: 'Golf', HOTEL_MEMBERSHIP: 'Hotel membership', COBRANDED_OTT: 'OTT membership',
};
const WINDOW = { 'previous-quarter': 'last quarter', 'same-quarter': 'in the quarter', 'previous-month': 'last month', 'same-month': 'in the month', 'previous-year': 'last year', 'card-year': 'in the card year' };

const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const lakh = n => n >= 100000 && n % 1000 === 0 ? `₹${+(n / 100000).toFixed(2)} lakh` : inr(n);
const pct = n => `${+(+n).toFixed(2)}%`;
const norm = s => s.toLowerCase().replace(/credit card|card/g, '').replace(/[^a-z0-9+]/g, '');
// Splits on commas outside brackets, so "Swiggy (Food, Instamart)" stays one item.
const short = s => { if (s.length <= 60) return s.replace(/,(?=\S)/g, ', '); const p = s.split(/\s*,\s*(?![^()]*\))/); return p.length > 3 ? p.slice(0, 3).join(', ') + ' and more' : p.join(', '); };
const nice = iso => new Date(iso + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const dayBefore = iso => { const d = new Date(iso + 'T00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); };

function rewards(c) {
  const rows = c.rewards.map(r => {
    const label = r.merchants ? short(r.merchants) : CAT[r.category] || r.category;
    if (!r.ratePct) return [label, 'No rewards'];
    const kind = KIND[r.rewardType] || '';
    let v = r.rewardType === 'CASHBACK' ? `${pct(r.ratePct)} cashback` : `About ${pct(r.ratePct)} ${kind}`;
    if (r.monthlyCapRs) v += r.rewardType === 'CASHBACK' ? `, max ${inr(r.monthlyCapRs)} a month` : `, max ${inr(r.monthlyCapRs)} in value a month`;
    return [label, v];
  });
  // Default row last, as in the hand-written cards.
  rows.push(...rows.splice(c.rewards.findIndex(r => r.category === 'DEFAULT'), 1));
  const vals = [...new Set(c.rewards.filter(r => r.rewardType !== 'CASHBACK' && r.ratePct).map(r => r.pointValuePaisa))];
  if (vals.length === 1) rows.push([c.rewards.some(r => r.rewardType === 'AIRLINE_MILES') ? 'Mile value' : 'Point value', `About ₹${vals[0] % 100 ? (vals[0] / 100).toFixed(2) : vals[0] / 100} (CardAdvisor estimate)`]);
  return rows;
}

function loungeRows(l) {
  if (!l) return [];
  const side = (present, unl, year, q) => !present ? null : unl ? 'Unlimited' : year ? `${year} a year${q ? `, max ${q} a quarter` : ''}` : q ? `${q} a quarter` : 'Yes, check the bank’s terms';
  const rows = [];
  const dom = side(l.domesticPresent, l.domesticUnlimited, l.domesticVisitsPerYear, l.domesticPerQuarter);
  const intl = side(l.internationalPresent, l.internationalUnlimited, l.internationalVisitsPerYear, l.internationalPerQuarter);
  if (dom) rows.push(['Domestic lounge', dom]);
  if (intl) rows.push(['International lounge', intl + (l.programmes.length ? `, ${l.programmes.join(' or ')}` : '')]);
  if (l.membershipOnly && !intl) rows.push(['Lounge membership', 'Visits are paid']);
  if (l.railwayVisitsPerYear || l.railwayPerQuarter) rows.push(['Railway lounge', side(true, false, l.railwayVisitsPerYear, l.railwayPerQuarter)]);
  if (l.spendGate === 'gated' && l.spendGateAmountRs) rows.push(['To qualify', `${lakh(l.spendGateAmountRs)} ${WINDOW[l.spendGateWindow] || l.spendGateWindow || ''}${l.spendGateTiered ? ', more visits at higher spend' : ''}`.trim()]);
  else if (l.spendGate === 'booking') rows.push(['To qualify', 'Linked to a booking, check terms']);
  if (l.upcomingChangeFrom) {
    for (const r of rows) r.push({ until: dayBefore(l.upcomingChangeFrom) });
    rows.push(['Lounge, changing', l.upcomingChangeText.replace(/\s+/g, ' ').trim(), { from: l.upcomingChangeFrom }]);
  }
  return rows;
}

function perks(c, l) {
  const rows = loungeRows(l);
  if (!rows.length && c.perks.some(p => p.perkType === 'LOUNGE_ACCESS')) rows.push(['Airport lounge', 'Yes, check the bank’s terms']);
  const other = [...new Set(c.perks.map(p => PERK[p.perkType]).filter(Boolean))];
  if (other.length) rows.push(['Also includes', other.join(', ') + '. Details on the bank’s site']);
  if (!rows.length) rows.push(['Airport lounge', 'None listed']);
  return rows;
}

function fees(c) {
  const rows = [];
  rows.push(['Annual fee', c.lifetimeFree || c.annualFeeRs === 0 ? 'None' : c.annualFeeRs == null ? 'Not published' : `${inr(c.annualFeeRs)} + GST`]);
  if (c.joiningFeeRs) rows.push(['Joining fee', `${inr(c.joiningFeeRs)} + GST`]);
  if (c.feeWaiverSpendRs) rows.push(['Fee waiver', `Spend ${lakh(c.feeWaiverSpendRs)} a year`]);
  rows.push(['Forex markup', c.forexMarkupPct == null ? 'Not published' : c.forexMarkupPct === 0 ? 'Zero' : `${pct(c.forexMarkupPct)} + GST`]);
  if (c.aprMonthlyPct != null) rows.push(['Interest', `${pct(c.aprMonthlyPct)}${c.aprMaxMonthlyPct ? ` to ${pct(c.aprMaxMonthlyPct)}` : ''} a month`]);
  if (c.availability === 'PAUSED') rows.push(['New applications', 'Paused by the bank']);
  if (c.availability === 'INVITE_ONLY') rows.push(['New applications', 'By invitation only']);
  return rows;
}

function line(c) {
  const r = c.rewards.filter(x => x.ratePct > 0).sort((a, b) => b.ratePct - a.ratePct);
  if (!r.length) return 'Few rewards listed';
  const top = r[0], base = c.rewards.find(x => x.category === 'DEFAULT');
  const m = top.merchants && short(top.merchants).replace(' and more', '…');
  const where = top.category === 'DEFAULT' ? 'all spends' : m && m.length <= 40 ? m : (CAT[top.category] || top.category).toLowerCase();
  const kind = top.rewardType === 'CASHBACK' ? '' : top.rewardType === 'AIRLINE_MILES' ? ' in miles' : ' in points';
  let s = `${top.rewardType === 'CASHBACK' ? '' : 'About '}${pct(top.ratePct)}${kind} on ${where}`;
  if (base && base !== top && base.ratePct) s += ` · ${pct(base.ratePct)} elsewhere`;
  return s;
}

function fee(c) {
  if (c.lifetimeFree || (c.annualFeeRs === 0 && !c.joiningFeeRs)) return 'Lifetime free';
  if (c.annualFeeRs == null) return 'Annual fee not published';
  let s = c.annualFeeRs === 0 ? `No annual fee · joining fee ${inr(c.joiningFeeRs)} + GST` : `${inr(c.annualFeeRs)} + GST a year`;
  if (c.feeWaiverSpendRs) s += ` · waived at ${lakh(c.feeWaiverSpendRs)} spend`;
  return s;
}

async function load(dir, f) {
  if (dir) return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const r = await fetch('https://cardadvisor.in/data/' + f);
  if (!r.ok) throw new Error(`${f}: HTTP ${r.status}`);
  return r.json();
}

(async () => {
  const dir = process.argv[2];
  const [cards, lounges] = await Promise.all([load(dir, 'cards.json'), load(dir, 'lounges.json')]);
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';globalThis.__d={LIST};', ctx);
  const { LIST } = ctx.__d;
  const byName = new Map(cards.cards.map(c => [norm(c.name), c]));
  const loungeBy = new Map(lounges.cards.map(l => [l.cardKey, l]));
  const out = {}, missing = [];
  for (const b of Object.keys(LIST)) for (const n of LIST[b].split('|')) {
    const c = byName.get(norm(RENAME[n] || n));
    if (!c) { missing.push(n); continue; }
    out[n] = {
      line: line(c), fee: fee(c), checked: nice(cards.asOf), source: ['CardAdvisor', c.url],
      rewards: rewards(c), perks: perks(c, loungeBy.get(c.cardKey)), fees: fees(c),
      // Raw earn rates for "Which card?" (rank.js): [category, % back, reward type, monthly cap in ₹, merchants, short label].
      earn: c.rewards.map(r => r.merchants ? [r.category, r.ratePct, r.rewardType, r.monthlyCapRs, r.merchants, short(r.merchants)] : [r.category, r.ratePct, r.rewardType, r.monthlyCapRs, null]), forex: c.forexMarkupPct,
    };
  }
  const body = Object.entries(out).map(([n, v]) => `${JSON.stringify(n)}:${JSON.stringify(v)}`).join(',\n');
  fs.writeFileSync(path.join(ROOT, 'cards-more.js'),
    `// Generated by tools/import-cardadvisor.js from CardAdvisor's open dataset, ${cards.asOf}.\n` +
    `// CardAdvisor (https://cardadvisor.in/data), CC BY 4.0. Do not edit by hand: re-run the script.\n` +
    `// Keyed by the card name in data.js LIST. Hand-written cards in data.js CARDS are not affected.\n` +
    `const MORE={\n${body}\n};\n`);
  console.log(`Wrote ${Object.keys(out).length} cards to cards-more.js. Not in CardAdvisor: ${missing.length}${missing.length ? ' (' + missing.join(', ') + '). Remove these from LIST in data.js, or hand-write them in CARDS' : ''}.`);
})().catch(e => { console.error(e.message); process.exit(1); });
