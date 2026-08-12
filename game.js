(() => {
"use strict";

const SAVE_KEY = "kinetik-kern-save-v1";
const TICK_MS = 100;
const AB_BUFF_MS = 5000;
const C3_BUFF_MS = 3000;
const MAX_OFFLINE_MS = 12 * 60 * 60 * 1000;

const GENERATORS = [
  { id: "micro", name: "Mikro-Kondensator", desc: "Speichert kleine Energiemengen.", baseCost: 15, baseProd: 0.1 },
  { id: "coil", name: "Ionenspule", desc: "Wandelt Ionenfluss in Energie um.", baseCost: 100, baseProd: 1 },
  { id: "plasma", name: "Plasmazelle", desc: "Stabilisiert Plasmareaktionen.", baseCost: 1100, baseProd: 8 },
  { id: "fusion", name: "Fusionsring", desc: "Fusioniert Materie zu Energie.", baseCost: 12000, baseProd: 47 },
  { id: "quantum", name: "Quantenresonator", desc: "Nutzt Quantenfluktuationen.", baseCost: 130000, baseProd: 260 },
  { id: "singularity", name: "Singularitätskern", desc: "Bändigt eine Mikro-Singularität.", baseCost: 1.4e6, baseProd: 1400 },
];

// angle: 0=right(B) 90=down(C) 180=left(A) 270=up(D), radius in % of container
const SKILLS = [
  { id: "a1", path: "a", name: "Präzisionsschlag", desc: "Klicks erzeugen +25% mehr Energie.", cost: 10, currency: "fp", requires: [], angle: 180, radius: 16 },
  { id: "a2", path: "a", name: "Kinetischer Rhythmus", desc: "Klicks innerhalb von 0,5s bauen einen Kombo-Zähler auf (+1% Ausstoß pro Stufe, max. 50).", cost: 25, currency: "fp", requires: ["a1"], angle: 180, radius: 27 },
  { id: "a3", path: "a", name: "Hydraulischer Druck", desc: "Klicks reduzieren Abklingzeiten aktiver Fähigkeiten.", cost: 50, currency: "fp", requires: ["a2"], angle: 180, radius: 38 },
  { id: "a4", path: "a", name: "Überladung", desc: "Klicks lösen sofort 5% des aktuellen passiven Sekundeneinkommens aus.", cost: 150, currency: "fp", requires: ["a3"], angle: 180, radius: 47, mastery: true },

  { id: "b1", path: "b", name: "Dauerbetrieb", desc: "Alle passiven Generatoren arbeiten +15% effizienter.", cost: 10, currency: "fp", requires: [], angle: 0, radius: 16 },
  { id: "b2", path: "b", name: "Massenproduktion", desc: "Die Preisskalierung für das nächste Gebäude-Upgrade sinkt um 5%.", cost: 25, currency: "fp", requires: ["b1"], angle: 0, radius: 27 },
  { id: "b3", path: "b", name: "Schwungrad-Speicher", desc: "Offline-Inaktivität generiert bis zu 12 Stunden lang 100% des normalen Ertrags.", cost: 50, currency: "fp", requires: ["b2"], angle: 0, radius: 38 },
  { id: "b4", path: "b", name: "Autonomes Netz", desc: "Generatoren steigern ihre Effizienz um +1% für jedes gekaufte Gebäude desselben Typs.", cost: 150, currency: "fp", requires: ["b3"], angle: 0, radius: 47, mastery: true },

  { id: "c1", path: "c", name: "Instabile Entladung", desc: "5% Chance, dass Klicks das 5-fache an Energie liefern (Kritischer Ertrag).", cost: 10, currency: "fp", requires: [], angle: 90, radius: 16 },
  { id: "c2", path: "c", name: "Funkenflug", desc: "Unregelmäßig erscheinen Energie-Funken. Anklicken gewährt 60 Sekunden passive Produktion sofort.", cost: 25, currency: "fp", requires: ["c1"], angle: 90, radius: 27 },
  { id: "c3", path: "c", name: "Polaritäts-Spitze", desc: "Kritische Treffer erhöhen die Krit-Chance für 3 Sekunden um +10% (stapelbar).", cost: 50, currency: "fp", requires: ["c2"], angle: 90, radius: 38 },
  { id: "c4", path: "c", name: "Quantensprung", desc: "Kritische Treffer erzeugen 0,1% der Kosten des teuersten aktiven Gebäudes als Bonus-Joule.", cost: 150, currency: "fp", requires: ["c3"], angle: 90, radius: 47, mastery: true },

  { id: "d1", path: "d", name: "Rest-Spannung", desc: "Starte nach einem Kollaps mit 10% der vorherigen Generatoren-Stufen.", cost: 5, currency: "entropy", requires: [], angle: 270, radius: 18 },
  { id: "d2", path: "d", name: "Katalysator", desc: "Jeder Punkt Entropie erhöht das Generieren von Forschungspunkten um +2%.", cost: 5, currency: "entropy", requires: ["d1"], angle: 270, radius: 31 },
  { id: "d3", path: "d", name: "Speicher-Expansion", desc: "Schaltet eine zweite Skilltree-Insel frei und gewährt +10% Gesamtproduktion.", cost: 15, currency: "entropy", requires: ["d2"], angle: 270, radius: 44 },

  { id: "ab", path: "bridge", name: "Kinematische Kopplung", desc: "Jeder Klick erhöht die Produktionsgeschwindigkeit aller Generatoren für 5s um +0,5% (stapelbar).", cost: 40, currency: "fp", requires: ["a2", "b2"], angle: 255, radius: 21 },
  { id: "ac", path: "bridge", name: "Kritische Kette", desc: "Erreicht der Kombo-Zähler 50, ist der nächste Klick zu 100% kritisch mit 10-fachem Multiplikator.", cost: 60, currency: "fp", requires: ["a3", "c3"], angle: 135, radius: 21 },
  { id: "bc", path: "bridge", name: "Automatisierte Entladung", desc: "Passive Generatoren können nun ebenfalls kritische Treffer auslösen (halbe Wahrscheinlichkeit des manuellen Werts).", cost: 40, currency: "fp", requires: ["b2", "c2"], angle: 45, radius: 21 },
];

function defaultState() {
  const generators = {};
  GENERATORS.forEach(g => { generators[g.id] = 0; });
  return {
    joule: 0,
    totalJouleEver: 0,
    fp: 0,
    totalFpEver: 0,
    entropy: 0,
    generators,
    unlockedSkills: [],
    combo: 0,
    lastClickTime: 0,
    critBuffs: [],
    abBuffs: [],
    hasCollapsedOnce: false,
    lastSeen: Date.now(),
  };
}

let state = load();
let unlockedSet = new Set(state.unlockedSkills);
let buyMode = "1";
let selectedSkillId = null;

function save() {
  state.lastSeen = Date.now();
  state.unlockedSkills = Array.from(unlockedSet);
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return Object.assign(base, parsed, {
      generators: Object.assign(base.generators, parsed.generators || {}),
    });
  } catch (e) {
    return defaultState();
  }
}

function hasSkill(id) { return unlockedSet.has(id); }

function formatNumber(n) {
  if (n === null || n === undefined || Number.isNaN(n)) return "0";
  const sign = n < 0 ? "-" : "";
  n = Math.abs(n);
  if (n < 1000) return sign + (n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : Math.floor(n).toString());
  const suffixes = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
  const tier = Math.min(Math.floor(Math.log10(n) / 3), suffixes.length - 1);
  const scaled = n / Math.pow(1000, tier);
  return sign + scaled.toFixed(scaled < 10 ? 2 : scaled < 100 ? 1 : 0) + suffixes[tier];
}

// ---------- Derived values ----------

function generatorInfo(id) {
  return GENERATORS.find(g => g.id === id);
}

function costGrowth() {
  return 1 + 0.15 * (hasSkill("b2") ? 0.95 : 1);
}

function generatorCost(id, count) {
  const g = generatorInfo(id);
  return g.baseCost * Math.pow(costGrowth(), count);
}

function generatorBulkCost(id, count, n) {
  const g = generatorInfo(id);
  const growth = costGrowth();
  return g.baseCost * Math.pow(growth, count) * (Math.pow(growth, n) - 1) / (growth - 1);
}

function maxAffordable(id, count, budget) {
  const g = generatorInfo(id);
  const growth = costGrowth();
  const firstCost = g.baseCost * Math.pow(growth, count);
  if (budget < firstCost) return 0;
  const n = Math.floor(Math.log((budget * (growth - 1)) / firstCost + 1) / Math.log(growth));
  return Math.max(0, n);
}

function activeAbBuffCount() {
  const now = Date.now();
  state.abBuffs = state.abBuffs.filter(t => t > now);
  return state.abBuffs.length;
}

function activeCritBuffCount() {
  const now = Date.now();
  state.critBuffs = state.critBuffs.filter(t => t > now);
  return state.critBuffs.length;
}

function getClickCritChance() {
  let c = hasSkill("c1") ? 0.05 : 0;
  if (hasSkill("c3")) c += activeCritBuffCount() * 0.10;
  return Math.min(c, 1);
}

function globalMultiplier() {
  return 1 + (hasSkill("d3") ? 0.10 : 0);
}

function joulePerSecond() {
  let total = 0;
  GENERATORS.forEach(g => {
    const count = state.generators[g.id] || 0;
    if (count <= 0) return;
    let prod = count * g.baseProd;
    if (hasSkill("b4")) prod *= (1 + count * 0.01);
    total += prod;
  });
  total *= 1 + (hasSkill("b1") ? 0.15 : 0);
  total *= 1 + (hasSkill("ab") ? activeAbBuffCount() * 0.005 : 0);
  total *= globalMultiplier();
  return total;
}

function fpPerSecond() {
  let base = 0.02 * Math.sqrt(state.totalJouleEver + 1);
  if (hasSkill("d2")) base *= (1 + state.entropy * 0.02);
  return base;
}

function mostExpensiveActiveGeneratorCost() {
  let best = null;
  GENERATORS.forEach(g => {
    const count = state.generators[g.id] || 0;
    if (count <= 0) return;
    const cost = generatorCost(g.id, count);
    if (best === null || cost > best) best = cost;
  });
  if (best === null) best = GENERATORS[0].baseCost;
  return best;
}

function addJoule(amount) {
  if (amount <= 0) return;
  state.joule += amount;
  state.totalJouleEver += amount;
}

// ---------- Click handling ----------

function onCoreClick(evt) {
  const now = Date.now();

  if (hasSkill("a2")) {
    state.combo = (now - state.lastClickTime <= 500) ? Math.min(50, state.combo + 1) : 1;
  }
  state.lastClickTime = now;

  const comboMult = hasSkill("a2") ? 1 + state.combo * 0.01 : 1;
  const clickMult = hasSkill("a1") ? 1.25 : 1;
  const basePower = 1 * clickMult * comboMult;

  let isCrit = false;
  let critMult = 1;
  let guaranteed = false;

  if (hasSkill("ac") && state.combo >= 50) {
    guaranteed = true;
  }
  const critChance = getClickCritChance();
  if (guaranteed || (hasSkill("c1") && Math.random() < critChance)) {
    isCrit = true;
    critMult = guaranteed ? 10 : 5;
    if (guaranteed) state.combo = 0;
    if (hasSkill("c3")) state.critBuffs.push(now + C3_BUFF_MS);
  }

  let gained = basePower * critMult;

  if (hasSkill("a4")) gained += joulePerSecond() * 0.05;
  if (hasSkill("ab")) state.abBuffs.push(now + AB_BUFF_MS);
  if (isCrit && hasSkill("c4")) gained += mostExpensiveActiveGeneratorCost() * 0.001;

  addJoule(gained);
  playCoreFeedback(isCrit);
  renderTopbar();
  renderHome();
}

function playCoreFeedback(isCrit) {
  const core = document.getElementById("core");
  const pulse = document.createElement("div");
  pulse.className = "click-pulse";
  core.appendChild(pulse);
  setTimeout(() => pulse.remove(), 550);
  if (isCrit) {
    core.classList.add("crit");
    setTimeout(() => core.classList.remove("crit"), 250);
  }
}

// ---------- Generators ----------

function buyGenerator(id) {
  const count = state.generators[id] || 0;
  let n = 1;
  if (buyMode === "10") n = 10;
  if (buyMode === "max") n = maxAffordable(id, count, state.joule);
  if (n <= 0) return;
  const cost = generatorBulkCost(id, count, n);
  if (state.joule < cost) return;
  state.joule -= cost;
  state.generators[id] = count + n;
  save();
  renderGenerators();
  renderTopbar();
}

function renderGenerators() {
  const list = document.getElementById("generator-list");
  list.innerHTML = "";
  GENERATORS.forEach(g => {
    const count = state.generators[g.id] || 0;
    let n = 1;
    if (buyMode === "10") n = 10;
    if (buyMode === "max") n = Math.max(1, maxAffordable(g.id, count, state.joule));
    const cost = generatorBulkCost(g.id, count, n);
    const affordable = state.joule >= cost && (buyMode !== "max" || maxAffordable(g.id, count, state.joule) > 0);

    const row = document.createElement("div");
    row.className = "generator" + (affordable ? "" : " unaffordable");
    row.innerHTML = `
      <div>
        <div class="g-name">${g.name}</div>
        <div class="g-desc">${g.desc}</div>
      </div>
      <div class="g-right">
        <span class="g-cost">${formatNumber(cost)} J</span>
        <span class="g-count">${count}x · ${formatNumber(g.baseProd * count)} J/s</span>
      </div>`;
    row.addEventListener("click", () => buyGenerator(g.id));
    list.appendChild(row);
  });
}

// ---------- Skilltree ----------

function polarPos(angle, radius) {
  const rad = (angle * Math.PI) / 180;
  return { x: 50 + radius * Math.cos(rad), y: 50 + radius * Math.sin(rad) };
}

function skillById(id) { return SKILLS.find(s => s.id === id); }

function canUnlock(skill) {
  if (hasSkill(skill.id)) return false;
  if (skill.path === "d" && !state.hasCollapsedOnce) return false;
  for (const req of skill.requires) if (!hasSkill(req)) return false;
  const balance = skill.currency === "entropy" ? state.entropy : state.fp;
  return balance >= skill.cost;
}

function isVisible(skill) {
  if (skill.path !== "d") return true;
  return state.hasCollapsedOnce;
}

function unlockSkill(id) {
  const skill = skillById(id);
  if (!skill || !canUnlock(skill)) return;
  if (skill.currency === "entropy") state.entropy -= skill.cost;
  else state.fp -= skill.cost;
  unlockedSet.add(id);
  save();
  toast(`${skill.name} freigeschaltet!`);
  renderSkilltree();
  renderTopbar();
  renderPrestige();
}

let treeBuilt = false;

function buildSkilltree() {
  const svg = document.getElementById("tree-lines");
  const nodesLayer = document.getElementById("tree-nodes");
  svg.innerHTML = "";

  SKILLS.forEach(skill => {
    skill.requires.forEach(reqId => {
      const req = skillById(reqId);
      const p1 = polarPos(skill.angle, skill.radius);
      const p2 = polarPos(req.angle, req.radius);
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", p1.x); line.setAttribute("y1", p1.y);
      line.setAttribute("x2", p2.x); line.setAttribute("y2", p2.y);
      line.classList.add("tree-line");
      line.dataset.pair = [skill.id, reqId].sort().join("-");
      svg.appendChild(line);
    });
  });

  ["a", "b", "c", "d"].forEach(path => {
    const first = SKILLS.find(s => s.path === path && s.requires.length === 0);
    if (!first) return;
    const p = polarPos(first.angle, first.radius);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", 50); line.setAttribute("y1", 50);
    line.setAttribute("x2", p.x); line.setAttribute("y2", p.y);
    line.classList.add("tree-line");
    line.dataset.pair = ["center", first.id].sort().join("-");
    svg.appendChild(line);
  });

  SKILLS.forEach(skill => {
    const pos = polarPos(skill.angle, skill.radius);
    const node = document.createElement("div");
    node.className = "skill-node path-" + skill.path + (skill.mastery ? " mastery" : "");
    node.style.left = pos.x + "%";
    node.style.top = pos.y + "%";
    node.textContent = skill.id.toUpperCase();
    node.dataset.id = skill.id;
    node.addEventListener("click", () => {
      selectedSkillId = skill.id;
      renderSkilltree();
    });
    nodesLayer.appendChild(node);
  });

  treeBuilt = true;
}

function renderSkilltree() {
  if (!treeBuilt) buildSkilltree();

  SKILLS.forEach(skill => {
    const node = document.querySelector(`.skill-node[data-id="${skill.id}"]`);
    if (!node) return;
    const visible = isVisible(skill);
    node.style.display = visible ? "flex" : "none";
    node.classList.toggle("unlocked", hasSkill(skill.id));
    node.classList.toggle("locked", !hasSkill(skill.id) && !canUnlock(skill));
    node.classList.toggle("affordable", !hasSkill(skill.id) && canUnlock(skill));
    node.classList.toggle("selected", selectedSkillId === skill.id);
  });

  document.querySelectorAll(".tree-line").forEach(line => {
    const [idA, idB] = line.dataset.pair.split("-");
    const a = idA === "center" || hasSkill(idA);
    const b = idB === "center" || hasSkill(idB);
    line.classList.toggle("active", a && b);
  });

  renderSkillDetail();
}

function renderSkillDetail() {
  const box = document.getElementById("skill-detail");
  if (!selectedSkillId) {
    box.innerHTML = '<p class="hint">Wähle einen Knoten, um Details zu sehen.</p>';
    return;
  }
  const skill = skillById(selectedSkillId);
  const unlocked = hasSkill(skill.id);
  const unlockable = canUnlock(skill);
  const currencyLabel = skill.currency === "entropy" ? "Entropie" : "FP";
  const missingReqs = skill.requires.filter(r => !hasSkill(r));
  const lockedByPrestige = skill.path === "d" && !state.hasCollapsedOnce;

  let statusLine = "";
  if (unlocked) statusLine = "Freigeschaltet";
  else if (lockedByPrestige) statusLine = "Erfordert einen Reaktor-Kollaps";
  else if (missingReqs.length) statusLine = "Erfordert: " + missingReqs.map(r => r.toUpperCase()).join(", ");

  box.innerHTML = `
    <h3>${skill.name}</h3>
    <div class="sd-desc">${skill.desc}</div>
    <div class="sd-cost">${unlocked ? "" : formatNumber(skill.cost) + " " + currencyLabel}</div>
    ${statusLine ? `<div class="hint">${statusLine}</div>` : ""}
    <button id="unlock-btn" ${unlocked || !unlockable ? "disabled" : ""}>${unlocked ? "Freigeschaltet" : "Freischalten"}</button>
  `;
  const btn = document.getElementById("unlock-btn");
  if (btn) btn.addEventListener("click", () => unlockSkill(skill.id));
}

// ---------- Prestige ----------

function projectedEntropyGain() {
  return Math.floor(Math.sqrt(state.totalJouleEver / 1e6));
}

function doCollapse() {
  const gain = projectedEntropyGain();
  if (gain < 1) return;

  const prevCounts = {};
  GENERATORS.forEach(g => { prevCounts[g.id] = state.generators[g.id] || 0; });

  state.entropy += gain;
  state.hasCollapsedOnce = true;
  state.joule = 0;
  state.totalJouleEver = 0;
  state.fp = 0;
  state.combo = 0;
  state.critBuffs = [];
  state.abBuffs = [];

  GENERATORS.forEach(g => {
    state.generators[g.id] = hasSkill("d1") ? Math.floor(prevCounts[g.id] * 0.10) : 0;
  });

  unlockedSet = new Set(Array.from(unlockedSet).filter(id => skillById(id).path === "d"));

  save();
  toast(`Kollaps ausgelöst! +${gain} Entropie erhalten.`);
  renderAll();
  switchView("home");
}

function renderPrestige() {
  const gain = projectedEntropyGain();
  document.getElementById("prestige-gain").textContent = gain;
  const btn = document.getElementById("collapse-btn");
  btn.disabled = gain < 1;
}

// ---------- Sparks ----------

let sparkTimer = 0;

function maybeSpawnSpark(dt) {
  if (!hasSkill("c2")) return;
  sparkTimer -= dt;
  if (sparkTimer > 0) return;
  sparkTimer = 15 + Math.random() * 25;
  if (document.getElementById("view-home").classList.contains("active")) {
    spawnSpark();
  }
}

function spawnSpark() {
  const layer = document.getElementById("spark-layer");
  const el = document.createElement("div");
  el.className = "spark";
  const margin = 60;
  const x = margin + Math.random() * (window.innerWidth - margin * 2);
  const y = 120 + Math.random() * (window.innerHeight - 300);
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.addEventListener("click", () => {
    const bonus = joulePerSecond() * 60;
    addJoule(bonus);
    toast(`Energie-Funke eingesammelt: +${formatNumber(bonus)} J`);
    el.remove();
    renderTopbar();
    renderHome();
  });
  layer.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

// ---------- Toasts ----------

function toast(message) {
  const layer = document.getElementById("toast-layer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// ---------- Rendering: topbar / home ----------

function renderTopbar() {
  document.getElementById("joule-value").textContent = formatNumber(state.joule);
  document.getElementById("fp-value").textContent = formatNumber(state.fp);
  document.getElementById("entropy-value").textContent = formatNumber(state.entropy);
}

function renderHome() {
  document.getElementById("core-joule-value").textContent = formatNumber(state.joule);
  document.getElementById("combo-value").textContent = state.combo;
  document.getElementById("crit-value").textContent = (getClickCritChance() * 100).toFixed(1) + "%";
  document.getElementById("stat-jps").textContent = formatNumber(joulePerSecond());
  document.getElementById("stat-fps").textContent = formatNumber(fpPerSecond());
  document.getElementById("stat-lifetime").textContent = formatNumber(state.totalJouleEver);
}

function renderAll() {
  renderTopbar();
  renderHome();
  renderGenerators();
  renderSkilltree();
  renderPrestige();
}

// ---------- View switching ----------

function switchView(name) {
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + name));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === name));
}

// ---------- Game loop ----------

let lastTick = Date.now();

function gameLoop() {
  const now = Date.now();
  const dt = Math.min(2, (now - lastTick) / 1000);
  lastTick = now;

  let produced = joulePerSecond() * dt;

  if (hasSkill("bc") && hasSkill("c1")) {
    const passiveCritChance = getClickCritChance() / 2;
    if (Math.random() < passiveCritChance * dt) {
      produced *= 5;
    }
  }
  addJoule(produced);

  if (hasSkill("a2") && now - state.lastClickTime > 500) {
    state.combo = 0;
  }

  const fpGain = fpPerSecond() * dt;
  state.fp += fpGain;
  state.totalFpEver += fpGain;

  maybeSpawnSpark(dt);

  renderTopbar();
  renderHome();
  if (document.getElementById("view-generators").classList.contains("active")) renderGenerators();
  if (document.getElementById("view-skilltree").classList.contains("active")) renderSkilltree();
  if (document.getElementById("view-prestige").classList.contains("active")) renderPrestige();
}

let autosaveCounter = 0;
function tickWrapper() {
  gameLoop();
  autosaveCounter += TICK_MS;
  if (autosaveCounter >= 10000) {
    autosaveCounter = 0;
    save();
  }
}

// ---------- Offline progress ----------

function applyOfflineProgress() {
  const elapsedMs = Date.now() - (state.lastSeen || Date.now());
  if (elapsedMs < 5000) return;
  const hint = document.getElementById("offline-hint");
  if (!hasSkill("b3")) {
    hint.textContent = "Schalte Schwungrad-Speicher (Pfad Automation) frei, um Offline-Fortschritt zu erhalten.";
    return;
  }
  const cappedMs = Math.min(elapsedMs, MAX_OFFLINE_MS);
  const seconds = cappedMs / 1000;
  const gained = joulePerSecond() * seconds;
  addJoule(gained);
  const hours = (cappedMs / 3600000).toFixed(1);
  hint.textContent = `Willkommen zurück! Offline für ${hours}h: +${formatNumber(gained)} Joule.`;
  toast(`Offline-Ertrag: +${formatNumber(gained)} Joule`);
}

// ---------- Settings ----------

function exportSave() {
  save();
  document.getElementById("io-area").value = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
}

function importSave() {
  const raw = document.getElementById("io-area").value.trim();
  if (!raw) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(raw))));
    const base = defaultState();
    state = Object.assign(base, parsed, {
      generators: Object.assign(base.generators, parsed.generators || {}),
    });
    unlockedSet = new Set(state.unlockedSkills || []);
    save();
    renderAll();
    toast("Speicherstand importiert.");
  } catch (e) {
    toast("Import fehlgeschlagen: ungültiges Format.");
  }
}

function resetSave() {
  if (!window.confirm("Wirklich den gesamten Spielstand löschen? Dies kann nicht rückgängig gemacht werden.")) return;
  localStorage.removeItem(SAVE_KEY);
  state = defaultState();
  unlockedSet = new Set();
  selectedSkillId = null;
  save();
  renderAll();
  toast("Spielstand gelöscht.");
}

// ---------- Init ----------

function init() {
  applyOfflineProgress();

  document.getElementById("core").addEventListener("click", onCoreClick);

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll(".buy-mode").forEach(btn => {
    btn.addEventListener("click", () => {
      buyMode = btn.dataset.mode;
      document.querySelectorAll(".buy-mode").forEach(b => b.classList.toggle("active", b === btn));
      renderGenerators();
    });
  });

  document.getElementById("collapse-btn").addEventListener("click", doCollapse);
  document.getElementById("btn-export").addEventListener("click", exportSave);
  document.getElementById("btn-import").addEventListener("click", importSave);
  document.getElementById("btn-reset").addEventListener("click", resetSave);

  buildSkilltree();
  renderAll();
  save();

  setInterval(tickWrapper, TICK_MS);
  window.addEventListener("beforeunload", save);
}

document.addEventListener("DOMContentLoaded", init);
})();
