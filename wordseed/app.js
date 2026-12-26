/* Wordseed. Data lives in words.js. This file: 1 data, 2 pages and search, 3 the 3D map. */
(() => {
"use strict";
const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- 1. data: words hang on a tree of older forms ---------- */
const nodes = new Map(), words = [], problems = [];
let group;
for (const line of WORD_DATA.split("\n")) {
  const t = line.trim();
  if (!t) continue;
  if (t.startsWith("## ")) { group = t.slice(3); if (!GROUPS[group]) problems.push("unknown group " + group); continue; }
  const [text, cent, path, story = ""] = t.split("|");
  if (!path) { problems.push("bad line: " + t); continue; }
  let prev = null;
  for (const step of path.split(">")) {
    const [, lang, form, gloss = ""] = step.match(/^([a-z]+):([^=]+)=?(.*)$/) || [];
    if (!LANGS[lang]) { problems.push("bad step: " + step + " in " + text); continue; }
    const id = lang + ":" + form;
    let n = nodes.get(id);
    if (!n) nodes.set(id, n = { id, lang, form, gloss, parent: null, kids: [], group });
    if (gloss && !n.gloss) n.gloss = gloss;
    if (prev && !n.parent) { n.parent = prev; prev.kids.push(n); }
    else if (prev && n.parent !== prev) problems.push(`${text}: ${id} has two parents, ${n.parent.id} and ${prev.id}`);
    prev = n;
  }
  const w = { word: true, text, cent: +cent, story, group, parent: prev, kids: [], i: words.length };
  prev.kids.push(w); words.push(w);
}
const chain = n => { const c = []; for (; n; n = n.parent) c.unshift(n); return c; };
const leaves = n => n.word ? [n] : n.kids.flatMap(leaves);
for (const w of words) {
  w.path = chain(w); w.root = w.path[0];
  w.hay = w.path.map(n => n.word ? n.text : `${n.form} ${n.gloss} ${LANGS[n.lang][0]}`).map(plain);
}
const byText = new Map(words.map(w => [plain(w.text), w]));
if (byText.size !== words.length) problems.push("duplicate word");
if (problems.length) console.warn("words.js:", problems);
window.wordseed = { words, nodes, problems };

/* ---------- 2. pages and search ---------- */
const panel = $("#panel"), color = g => GROUPS[g][1];
const href = w => "#word/" + encodeURIComponent(w.text);
const source = w => `https://en.wiktionary.org/wiki/${encodeURIComponent((SOURCE_PAGES[w.text] || w.text).replace(/ /g, "_"))}#English`;
const ord = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
const when = w => w.cent ? `In English since about the ${ord(w.cent)} century` : "In English since before 1100";
const chip = w => `<li><a href="${href(w)}" style="--c:${color(w.group)}"><i class="dot"></i>${esc(w.text)}</a></li>`;
const bar = back => `<div class="bar">${back}<button class="link" data-close>Close</button></div>`;
let map = null, current = null;

function wordPage(w) {
  const kin = leaves(w.root).filter(x => x !== w);
  const steps = w.path.map(n => n.word
    ? `<li><span class="lang">English</span><span class="form">${esc(n.text)}</span></li>`
    : `<li><span class="lang">${LANGS[n.lang][0]}</span><span class="form" ${n.lang === "en" ? "" : 'translate="no"'}>${esc(n.form)}</span>${n.gloss ? `<span class="gloss">${esc(n.gloss)}</span>` : ""}</li>`).join("");
  panel.innerHTML = bar(`<a class="link" style="text-decoration:none;--c:${color(w.group)}" href="#from/${w.group}"><i class="dot"></i>${GROUPS[w.group][0]}</a>`) +
    `<h2>${esc(w.text)}</h2><p class="lede">${when(w)}</p>` +
    (w.story ? `<p class="story">${esc(w.story)}</p>` : "") +
    `<div class="acts">${"speechSynthesis" in window ? `<button class="btn soft" data-say>Hear it</button>` : ""}${map ? `<button class="btn soft" data-replay>Replay the journey</button>` : ""}</div>` +
    `<ol class="path" style="--c:${color(w.group)}">${steps}</ol>` +
    (kin.length ? `<h3>Grew from the same root</h3><ul class="chips">${kin.map(chip).join("")}</ul>` : "") +
    (w.path.some(n => n.form && n.form.startsWith("*")) ? `<p class="note">A star (*) marks a form nobody wrote down. Linguists worked it out by comparing later languages.</p>` : "") +
    `<p class="note"><a href="${source(w)}" target="_blank" rel="noopener">Check “${esc(w.text)}” on Wiktionary<span class="sr"> (opens in a new tab)</span></a><br>Dates here are approximate, and sources can differ.</p>`;
}
function groupPage(g) {
  const list = words.filter(w => w.group === g).sort((a, b) => a.text.localeCompare(b.text));
  panel.innerHTML = bar(`<span></span>`) + `<h2 class="area">${GROUPS[g][0]}</h2><p class="lede">${GROUPS[g][2]}</p><h3>${list.length} words</h3><ul class="chips">${list.map(chip).join("")}</ul>`;
}
function route() {
  const [, kind, raw] = location.hash.match(/^#(word|from)\/(.+)$/) || [];
  let key = ""; try { key = raw ? decodeURIComponent(raw) : ""; } catch { }
  const w = kind === "word" && byText.get(plain(key)), g = kind === "from" && GROUPS[key] && key;
  current = w ? { word: w } : g ? { group: g } : null;
  panel.hidden = !current;
  document.body.classList.toggle("busy", !!current);
  if (w) wordPage(w); else if (g) groupPage(g);
  document.title = (w ? `${w.text}: ` : g ? `${GROUPS[g][0]}: ` : "Wordseed: ") + "where English words come from";
  if (current) { panel.scrollTop = 0; if (!panel.contains(document.activeElement) && document.activeElement !== q) panel.focus({ preventScroll: true }); }
  map && map.show(current);
}
const home = () => { history.pushState(null, "", location.pathname + location.search); route(); };
panel.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) home();
  if (e.target.closest("[data-replay]")) map.replay();
  if (e.target.closest("[data-say]")) {
    const u = new SpeechSynthesisUtterance(current.word.text); u.lang = "en-GB"; u.rate = .85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
});
$(".brand").addEventListener("click", e => { e.preventDefault(); home(); });
$("#surprise").addEventListener("click", () => {
  const pool = words.filter(w => w.story && w.path.length > 2 && !(current && current.word === w));
  location.hash = href(pool[Math.random() * pool.length | 0]);
});

const q = $("#q"), list = $("#results");
let hits = [], sel = -1;
function search() {
  const s = plain(q.value.trim());
  hits = !s ? [] : words.map(w => {
    const t = plain(w.text);
    let r = t === s ? 0 : t.startsWith(s) ? 1 : t.includes(s) ? 3 : 9, via = null;
    if (r > 2 && s.length > 1) w.path.forEach((n, i) => { if (!n.word && w.hay[i].split(/[\s*]+/).some(p => p.startsWith(s)) && r > 2) { r = 2; via = n; } });
    return { w, r, via };
  }).filter(h => h.r < 9).sort((a, b) => a.r - b.r || a.w.text.length - b.w.text.length).slice(0, 8);
  sel = hits.length ? 0 : -1;
  list.innerHTML = hits.map((h, i) => `<li role="option" id="r${i}" aria-selected="${i === sel}"><b>${esc(h.w.text)}</b><span>${h.via ? `${LANGS[h.via.lang][0]} ${esc(h.via.form)}${h.via.gloss ? `, ${esc(h.via.gloss)}` : ""}` : GROUPS[h.w.group][0]}</span></li>`).join("")
    || (s ? `<li class="none">“${esc(q.value.trim())}” is not on the map yet.</li>` : "");
  mark(); open(!!s);
}
const open = on => { list.hidden = !on; q.setAttribute("aria-expanded", on); if (!on) q.removeAttribute("aria-activedescendant"); };
function mark() { [...list.children].forEach((li, i) => { if (hits.length) { li.setAttribute("aria-selected", i === sel); if (i === sel) li.scrollIntoView({ block: "nearest" }); } }); sel >= 0 ? q.setAttribute("aria-activedescendant", "r" + sel) : q.removeAttribute("aria-activedescendant"); }
function pick(i) { if (!hits[i]) return; const w = hits[i].w; q.value = ""; open(false); q.blur(); location.hash = href(w); }
q.addEventListener("input", search);
q.addEventListener("focus", () => q.value && search());
q.addEventListener("blur", () => open(false));
q.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (hits.length) { sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length; mark(); } }
  else if (e.key === "Enter") pick(sel);
  else if (e.key === "Escape") { e.stopPropagation(); q.value ? (q.value = "", open(false)) : q.blur(); }
});
list.addEventListener("mousedown", e => { e.preventDefault(); const li = e.target.closest("[role=option]"); if (li) pick([...list.children].indexOf(li)); });
addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement !== q) { e.preventDefault(); q.focus(); }
  if (e.key === "Escape" && current) home();
});
$("#count").textContent = words.length;
addEventListener("hashchange", route); addEventListener("popstate", route);
route();

/* ---------- 3. the map ---------- */
Promise.all([import("three"), import("three/addons/controls/OrbitControls.js")])
  .then(([T, { OrbitControls }]) => { map = buildMap(T, OrbitControls); wordseed.map = map; route(); })
  .catch(err => { console.error(err); $("#fail").insertAdjacentHTML("beforeend", `<ul class="chips">${Object.keys(GROUPS).map(k => `<li><a href="#from/${k}" style="--c:${color(k)}"><i class="dot"></i>${GROUPS[k][0]}</a></li>`).join("")}</ul>`); $("#fail").hidden = false; });

function buildMap(T, OrbitControls) {
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const canvas = $("#scene");
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(38, 1, .1, 30);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: .07, enablePan: false, minDistance: 1.55, maxDistance: 7, rotateSpeed: .6, zoomSpeed: .7, autoRotate: !calm, autoRotateSpeed: .35 });

  // Each group gets a patch of the sphere sized by its word count. Patches push apart until they stop overlapping.
  const keys = Object.keys(GROUPS), patches = {};
  keys.forEach((k, i) => {
    const list = words.filter(w => w.group === k), y = 1 - 2 * (i + .5) / keys.length, a = i * 2.39996, r = Math.sqrt(1 - y * y);
    patches[k] = { list, dir: V(r * Math.cos(a), y, r * Math.sin(a)), ang: Math.acos(1 - 2 * .74 * list.length / words.length) };
  });
  const ps = Object.values(patches);
  for (let n = 0; n < 900; n++) for (const a of ps) for (const b of ps) {
    if (a === b) continue;
    const gap = a.ang + b.ang + .03 - a.dir.angleTo(b.dir);
    if (gap > 0) { const push = a.dir.clone().sub(b.dir).setLength(gap * .12); a.dir.add(push).normalize(); b.dir.sub(push).normalize(); }
  }
  const frame = d => { const u = V(0, 1, 0).cross(d); if (u.lengthSq() < .01) u.set(1, 0, 0).cross(d); u.normalize(); return [u, d.clone().cross(u)]; };
  for (const p of ps) {
    const [u, v] = frame(p.dir);
    [...p.list].sort((a, b) => a.root === b.root ? 0 : (a.root.id < b.root.id ? -1 : 1)).forEach((w, i) => {
      const t = p.ang * Math.sqrt((i + .5) / p.list.length), a = i * 2.39996;
      w.pos = p.dir.clone().multiplyScalar(Math.cos(t)).addScaledVector(u, Math.sin(t) * Math.cos(a)).addScaledVector(v, Math.sin(t) * Math.sin(a)).multiplyScalar(.97 + .06 * ((i * 7) % 5) / 4);
    });
  }
  const place = (n, min) => {
    if (n.word) return;
    const d = V(0, 0, 0); leaves(n).forEach(w => d.add(w.pos));
    if (d.lengthSq() < 1e-4) d.set(0, 1, 0);
    const r = Math.min(.92, Math.max(min + .06, LANGS[n.lang][1]));
    n.pos = d.setLength(r); n.kids.forEach(k => place(k, r));
  };
  const roots = [...nodes.values()].filter(n => !n.parent); roots.forEach(n => place(n, 0));
  const all = [...nodes.values(), ...words];
  const tint = n => n.lang === "ine" ? rgb("#8d92b8") : rgb(color(n.group));
  const curve = (a, b) => new T.QuadraticBezierCurve3(a.pos, b.pos.clone().setLength(a.pos.length() + (b.pos.length() - a.pos.length()) * .45), b.pos);

  // Shared look: far side fades, and a selection dims everything unrelated.
  const uni = { uDim: { value: 0 }, uPx: { value: 1 }, uTime: { value: 0 } };
  const head = `attribute vec3 tint; attribute float lit; attribute float alpha; uniform float uDim; varying vec4 vC;
    float fade(vec3 p){ float f = dot(normalize(p + 1e-5), normalize(cameraPosition)) * length(p); return mix(.13, 1., smoothstep(-.55, .5, f)); }
    void shade(vec3 p){ vC = vec4(tint, alpha * fade(p) * mix(1., mix(.1, 1.25, lit), uDim)); }`;
  const material = (body, frag) => new T.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, depthTest: false, vertexShader: head + body, fragmentShader: "varying vec4 vC;" + frag });
  const geometry = (pos, attrs) => {
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    for (const [k, [a, n]] of Object.entries(attrs)) g.setAttribute(k, new T.Float32BufferAttribute(a, n));
    return g;
  };
  const owners = []; // [attribute, node per vertex], so that "lit" can be updated
  const add = (Kind, pos, own, attrs, mat) => {
    const g = geometry(pos, { ...attrs, lit: [own.map(() => 0), 1] }), o = new Kind(g, mat);
    o.frustumCulled = false; owners.push([g.attributes.lit, own]); scene.add(o); return o;
  };
  { // stems
    const pos = [], own = [], col = [], al = [], seg = 12;
    for (const b of all) if (b.parent) {
      const pts = curve(b.parent, b).getPoints(seg), ca = tint(b.parent), cb = tint(b);
      for (let i = 0; i < seg; i++) for (const j of [i, i + 1]) { pos.push(...pts[j]); own.push(b); al.push(.8); col.push(...ca.map((c, k) => c + (cb[k] - c) * j / seg)); }
    }
    add(T.LineSegments, pos, own, { tint: [col, 3], alpha: [al, 1] }, material("void main(){ shade(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", "void main(){ gl_FragColor = vC; }"));
  }
  { // the feathery tuft on every seed, swaying slightly
    const pos = [], own = [], col = [], al = [], sway = [], hairs = 26;
    for (const w of words) {
      const d = w.pos.clone().normalize(), [u, v] = frame(d), c = tint(w);
      for (let i = 0; i < hairs; i++) {
        const a = i * 2.39996, s = .068 * Math.sqrt((i + 1) / hairs), tip = w.pos.clone().addScaledVector(d, .085 - s * .45).addScaledVector(u, Math.cos(a) * s).addScaledVector(v, Math.sin(a) * s);
        pos.push(...w.pos, ...tip); own.push(w, w); col.push(...c, ...c); al.push(.75, .5); sway.push(0, 1);
      }
    }
    add(T.LineSegments, pos, own, { tint: [col, 3], alpha: [al, 1], sway: [sway, 1] }, material("attribute float sway; uniform float uTime; void main(){ vec3 p = position; p += sway * .007 * vec3(sin(uTime + p.y*4.), sin(uTime*.8 + p.z*4.), cos(uTime*.9 + p.x*4.)); shade(p); gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }", "void main(){ gl_FragColor = vC; }"));
  }
  { // a dot for every form and word
    const pos = [], own = [], col = [], al = [], size = [];
    for (const n of all) { pos.push(...n.pos); own.push(n); col.push(...tint(n)); al.push(1); size.push(n.word ? 9 : 5 + Math.min(12, 2.2 * Math.sqrt(leaves(n).length))); }
    add(T.Points, pos, own, { tint: [col, 3], alpha: [al, 1], size: [size, 1] }, material("attribute float size; uniform float uPx; void main(){ shade(position); vec4 m = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * m; gl_PointSize = size * uPx * min(1.9, 3. / -m.z); }", "void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(.5, .4, r)); }"));
  }

  // The thick line drawn from the oldest form out to the chosen word.
  let trail = null, trailStart = 0;
  const trailMat = new T.ShaderMaterial({ uniforms: { c: { value: V(0, 0, 0) } }, depthTest: false, transparent: true, vertexShader: "void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", fragmentShader: "uniform vec3 c; void main(){ gl_FragColor = vec4(c,1.); }" });
  function setTrail(w) {
    if (trail) { scene.remove(trail); trail.geometry.dispose(); trail = null; }
    if (!w) return;
    const path = new T.CurvePath();
    for (let i = 1; i < w.path.length; i++) path.add(curve(w.path[i - 1], w.path[i]));
    trailMat.uniforms.c.value.set(...rgb(color(w.group)).map(x => x * .82));
    trail = new T.Mesh(new T.TubeGeometry(path, 160, .0075, 8), trailMat); trail.frustumCulled = false; trail.renderOrder = 5;
    const len = path.getCurveLengths(), total = len[len.length - 1]; trail.at = [0, ...len.map(l => l / total)];
    scene.add(trail); trailStart = performance.now() + (calm ? -1e5 : 500);
  }

  // Labels are real HTML, so they stay sharp.
  const box = $("#labels"), mk = (cls, html, go) => {
    const e = document.createElement(go ? "button" : "div"); e.className = "lb " + cls; e.innerHTML = html;
    if (go) { e.tabIndex = cls === "group" ? 0 : -1; e.onclick = go; e.addEventListener("wheel", ev => { ev.preventDefault(); canvas.dispatchEvent(new WheelEvent("wheel", ev)); }, { passive: false }); }
    box.append(e); return e;
  };
  const items = [];
  for (const k of keys) { const el = mk("group", GROUPS[k][0], () => location.hash = "from/" + k); el.style.setProperty("--c", color(k)); items.push({ el, group: k, pos: patches[k].dir.clone().multiplyScalar(1.06) }); }
  for (const w of words) { const el = mk("word", esc(w.text), () => location.hash = href(w)); el.style.setProperty("--c", color(w.group)); items.push(w.item = { el, word: w, pos: w.pos, drop: 20 }); }
  let steps = [];
  const measure = () => { for (const it of items) { it.w = it.el.offsetWidth; it.h = it.el.offsetHeight; } };
  measure(); document.fonts.ready.then(measure);

  // Camera moves
  let W = 1, H = 1, off = { x: 0, y: 0 }, offTo = { x: 0, y: 0 }, fly = null, focus = null, hover = null, dimTo = 0;
  const narrow = () => innerWidth <= 760;
  const fit = r => { const w = W - 2 * Math.abs(offTo.x), h = H - 2 * Math.abs(offTo.y); return r / Math.sin(Math.atan(Math.tan(19 * Math.PI / 180) * Math.min(h, w) / H)); };
  function flyTo(dir, dist) {
    const to = dir.clone().normalize(), from = camera.position.clone().normalize();
    fly = { from, to, axis: from.clone().cross(to).lengthSq() < 1e-6 ? V(0, 1, 0) : from.clone().cross(to).normalize(), ang: from.angleTo(to), d0: camera.position.length(), d1: T.MathUtils.clamp(dist, 1.6, 7), t: calm ? 1 : 0 };
  }
  // OrbitControls cannot look straight down a pole, so keep the camera away from them.
  const level = d => { d.normalize(); d.y = T.MathUtils.clamp(d.y, -.9, .9); return d.normalize(); };
  function show(cur) {
    focus = cur;
    offTo = !cur ? { x: 0, y: 0 } : narrow() ? { x: 0, y: H * .25 - 30 } : { x: 200, y: 0 };
    const family = cur && (cur.word ? new Set(leaves(cur.word.root).flatMap(w => w.path)) : null);
    for (const [attr, own] of owners) { for (let i = 0; i < own.length; i++) attr.array[i] = !cur ? 0 : family ? +family.has(own[i]) : +(own[i].group === cur.group); attr.needsUpdate = true; }
    dimTo = cur ? 1 : 0; controls.autoRotate = !cur && !calm && !touched;
    steps.forEach(s => s.el.remove()); steps = [];
    setTrail(cur && cur.word);
    if (cur && cur.word) {
      const w = cur.word;
      steps = w.path.map((n, i) => ({ pos: n.pos, i, el: mk("step" + (n.word ? " final" : ""), n.word ? esc(n.text) : `${esc(n.form)}<small>${LANGS[n.lang][0]}</small>`) }));
      steps.forEach(s => { s.w = s.el.offsetWidth; s.h = s.el.offsetHeight; });
      const d = w.pos.clone().normalize(); // look from the side, so that the path is seen lengthways
      const a = level(d.clone().applyAxisAngle(V(0, 1, 0), 1.05)), b = level(d.clone().applyAxisAngle(V(0, 1, 0), -1.05)), c = camera.position.clone().normalize();
      flyTo(a.dot(c) > b.dot(c) ? a : b, fit(1.2));
    } else if (cur) flyTo(level(patches[cur.group].dir.clone()), 1 + fit(Math.max(.34, Math.sin(patches[cur.group].ang) * 1.15)));
    else flyTo(camera.position, fit(1.2));
  }
  let touched = false;
  controls.addEventListener("start", () => { touched = true; controls.autoRotate = false; fly = null; });

  function resize() {
    W = innerWidth; H = innerHeight; const dpr = Math.min(devicePixelRatio, 2);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); camera.aspect = W / H; uni.uPx.value = dpr * Math.min(1, H / 700);
    camera.updateProjectionMatrix();
  }
  addEventListener("resize", () => { resize(); show(focus); });
  resize(); camera.position.copy(V(.35, .3, 1).setLength(fit(1.2)));

  // Pointer: the nearest seed within reach wins, so nobody has to hit a 9 pixel dot.
  const p3 = V(0, 0, 0);
  const project = pos => { p3.copy(pos).project(camera); return [(p3.x + 1) * W / 2, (1 - p3.y) * H / 2]; };
  const facing = pos => pos.dot(camera.position) / camera.position.length() / pos.length();
  function near(x, y, reach) {
    let best = null, bd = reach;
    for (const w of words) if (facing(w.pos) > .15) { const [a, b] = project(w.item.pos), d = Math.hypot(a - x, b - y); if (d < bd) { bd = d; best = w; } }
    return best;
  }
  let down = null;
  canvas.addEventListener("pointerdown", e => down = [e.clientX, e.clientY]);
  canvas.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && !e.buttons) { hover = near(e.clientX, e.clientY, 20); canvas.classList.toggle("hot", !!hover); dirty = 0; } });
  canvas.addEventListener("pointerleave", () => hover = null);
  canvas.addEventListener("pointerup", e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const w = near(e.clientX, e.clientY, e.pointerType === "mouse" ? 20 : 30); if (w) location.hash = href(w);
  });

  // Choose which labels fit without touching each other. Most important first.
  let dirty = 0;
  function choose(now) {
    const dist = camera.position.length(), taken = [], cw = focus && focus.word, right = focus && !narrow() ? W - 410 : W, bottom = focus && narrow() ? H * .5 : H, top = narrow() ? 116 : 64;
    const bh = $("#hint").getBoundingClientRect(); if (!focus) taken.push([bh.left, bh.top, bh.right, bh.bottom]);
    const grown = trail ? (now - trailStart) / 1900 : 0;
    // The word itself first, then the oldest form, then whatever still fits. The panel always lists every step.
    const order = steps.length ? [steps[steps.length - 1], ...steps.slice(0, -1)] : [];
    for (const s of order) {
      const [x, y] = project(s.pos), flip = x + 12 + s.w > right; s.dx = flip ? -s.w - 12 : 12; s.dy = -s.h / 2;
      let l = x + s.dx, t = y + s.dy; const hit = () => taken.some(b => l < b[2] && l + s.w > b[0] && t < b[3] && t + s.h > b[1]);
      for (let k = 0; k < 6 && hit(); k++) { const o = (k % 2 ? 1 : -1) * Math.ceil((k + 1) / 2) * 14; s.dy = -s.h / 2 + o; t = y + s.dy; }
      const fits = !hit(); s.on = fits && grown >= trail.at[s.i] - .02; if (fits) taken.push([l, t, l + s.w, t + s.h]);
    }
    const rank = it => it.word && it.word === hover ? -1 : it.group ? 0 : 1;
    const close = dist < 3.1; document.body.classList.toggle('near', close);
    const cand = [];
    for (const it of items) {
      it.want = false; const f = facing(it.pos);
      if (it.word === cw && cw) continue;
      const ok = it.word && it.word === hover ? true
        : it.group ? !focus && f > .3
        : cw ? it.word.root === cw.root : focus ? it.word.group === focus.group && f > .3 : close && f > .55;
      if (ok) { it.p = project(it.pos); it.key = rank(it) * 1e5 + (it.word ? Math.hypot(it.p[0] - right / 2, it.p[1] - H / 2) - (it.on ? 60 : 0) : -patches[it.group].list.length - (it.on ? 15 : 0)); cand.push(it); }
    }
    cand.sort((a, b) => a.key - b.key);
    for (const it of cand) {
      const [x, y] = it.p, l = x - it.w / 2, t = y - it.h / 2 + (it.drop || 0), b = [l, t, l + it.w, t + it.h];
      if (l < 4 || b[2] > right - 4 || t < top || b[3] > bottom - 4) continue;
      if (taken.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) continue;
      taken.push(b); it.want = true;
    }
    for (const it of items) if (it.on !== it.want) { it.on = it.want; it.el.classList.toggle("on", it.on); }
    for (const it of items) if (it.word) it.el.classList.toggle("hover", it.word === hover);
    for (const s of steps) s.el.classList.toggle("on", !!s.on);
  }

  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.5); const e = 1 - Math.pow(1 - fly.t, 3);
      camera.position.copy(fly.from).applyAxisAngle(fly.axis, fly.ang * e).multiplyScalar(fly.d0 + (fly.d1 - fly.d0) * e);
      if (fly.t >= 1) fly = null;
    }
    const k = calm ? 1 : 1 - Math.exp(-dt * 5);
    off.x += (offTo.x - off.x) * k; off.y += (offTo.y - off.y) * k; uni.uDim.value += (dimTo - uni.uDim.value) * k;
    camera.setViewOffset(W, H, off.x, off.y, W, H);
    if (!calm) uni.uTime.value += dt;
    controls.update(); camera.updateMatrixWorld();
    if (trail) { const n = trail.geometry.index.count, p = T.MathUtils.clamp((now - trailStart) / 1900, 0, 1); trail.geometry.setDrawRange(0, Math.floor(n * p / 48) * 48); }
    if (now - dirty > 110) { dirty = now; choose(now); }
    for (const it of items) if (it.on) { const [x, y] = project(it.pos); it.el.style.transform = `translate(${(x - it.w / 2).toFixed(1)}px,${(y - it.h / 2 + (it.drop || 0)).toFixed(1)}px)`; }
    for (const s of steps) { const [x, y] = project(s.pos); s.el.style.transform = `translate(${(x + (s.dx || 12)).toFixed(1)}px,${(y + (s.dy || 0)).toFixed(1)}px)`; }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
  return { show, replay() { trailStart = performance.now() + (calm ? -1e5 : 100); }, camera, patches };
}
})();
