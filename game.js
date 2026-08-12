(() => {
"use strict";

const SAVE_KEY = "kinetik-kern-save-v2";
const TICK_MS = 100;
const AB_BUFF_MS = 5000;
const C3_BUFF_MS = 3000;
const BASE_OFFLINE_MS = 12 * 60 * 60 * 1000;
const DEV_JOULE = 1e15;
const DEV_FP = 1e9;
const DEV_ENTROPY = 1e6;

const GENERATORS = [
  { id: "micro", name: "Mikro-Kondensator", desc: "Speichert kleine Energiemengen.", baseCost: 15, baseProd: 0.1 },
  { id: "coil", name: "Ionenspule", desc: "Wandelt Ionenfluss in Energie um.", baseCost: 100, baseProd: 1 },
  { id: "plasma", name: "Plasmazelle", desc: "Stabilisiert Plasmareaktionen.", baseCost: 1100, baseProd: 8 },
  { id: "fusion", name: "Fusionsring", desc: "Fusioniert Materie zu Energie.", baseCost: 12000, baseProd: 47 },
  { id: "quantum", name: "Quantenresonator", desc: "Nutzt Quantenfluktuationen.", baseCost: 130000, baseProd: 260 },
  { id: "singularity", name: "Singularitätskern", desc: "Bändigt eine Mikro-Singularität.", baseCost: 1.4e6, baseProd: 1400 },
  { id: "antimatter", name: "Antimaterie-Injektor", desc: "Energie aus Materie-Antimaterie-Auslöschung.", baseCost: 1.6e7, baseProd: 8200 },
  { id: "foldspace", name: "Dimensionsfalte", desc: "Zapft Energie aus gefalteten Raumdimensionen.", baseCost: 2.1e8, baseProd: 52000 },
  { id: "starcore", name: "Sternkern-Extraktor", desc: "Entzieht einem künstlichen Sternkern Energie.", baseCost: 2.8e9, baseProd: 340000 },
];

// Jeder Pfad verzweigt sich nach außen: Wurzel -> Stamm -> Gabelung (2) -> Enden (4).
// angle: 0=rechts(B) 90=unten(C) 180=links(A) 270=oben(D), radius in % des Containers
const SKILLS = [
  // --- Pfad A: Impuls (Manuell/Aktiv) ---
  { id: "a1", path: "a", name: "Präzisionsschlag", desc: "Klicks erzeugen +25% mehr Energie.", cost: 10, currency: "fp", requires: [], angle: 180, radius: 16 },
  { id: "a2", path: "a", name: "Kinetischer Rhythmus", desc: "Klicks innerhalb von 0,5s bauen einen Kombo-Zähler auf (+1% Ausstoß pro Stufe, max. 50).", cost: 25, currency: "fp", requires: ["a1"], angle: 180, radius: 27 },
  { id: "a2a", path: "a", name: "Adrenalin-Stoß", desc: "Klick-Energie zusätzlich +5%.", cost: 20, currency: "fp", requires: ["a2"], angle: 163, radius: 31, minor: true },
  { id: "a2b", path: "a", name: "Kombo-Speicher", desc: "Kombo-Toleranzfenster von 0,5s auf 0,7s erweitert.", cost: 20, currency: "fp", requires: ["a2"], angle: 197, radius: 31, minor: true },
  { id: "a3a", path: "a", name: "Hydraulischer Druck", desc: "Klicks reduzieren die Abklingzeit aller Sonder-Boosts um 0,2s.", cost: 50, currency: "fp", requires: ["a2"], angle: 158, radius: 38 },
  { id: "a3b", path: "a", name: "Rhythmus-Verstärker", desc: "Bei jeder 10. Kombo-Stufe ist der nächste Klick doppelt so stark.", cost: 50, currency: "fp", requires: ["a2"], angle: 202, radius: 38 },
  { id: "a4a1", path: "a", name: "Überladung", desc: "Klicks lösen sofort 5% des aktuellen passiven Sekundeneinkommens aus.", cost: 90, currency: "fp", requires: ["a3a"], angle: 147, radius: 48, mastery: true },
  { id: "a4a2", path: "a", name: "Doppelstoß", desc: "Sonder-Boosts mit Wirkungsdauer halten 50% länger an.", cost: 90, currency: "fp", requires: ["a3a"], angle: 169, radius: 48, mastery: true },
  { id: "a4b1", path: "a", name: "Unaufhaltsam", desc: "Die maximale Kombo-Stufe steigt von 50 auf 75.", cost: 90, currency: "fp", requires: ["a3b"], angle: 191, radius: 48, mastery: true },
  { id: "a4b2", path: "a", name: "Perfekte Synchronität", desc: "Erreicht die Kombo 50, werden alle Sonder-Boosts sofort wieder bereit.", cost: 90, currency: "fp", requires: ["a3b"], angle: 213, radius: 48, mastery: true },

  // --- Pfad B: Maschine (Automation/Passiv) ---
  { id: "b1", path: "b", name: "Dauerbetrieb", desc: "Alle passiven Generatoren arbeiten +15% effizienter. Instabilität zerfällt +50% schneller.", cost: 10, currency: "fp", requires: [], angle: 0, radius: 16 },
  { id: "b2", path: "b", name: "Massenproduktion", desc: "Die Preisskalierung für das nächste Gebäude-Upgrade sinkt um 5%.", cost: 25, currency: "fp", requires: ["b1"], angle: 0, radius: 27 },
  { id: "b2a", path: "b", name: "Kühlsystem", desc: "Käufe von Generatoren erzeugen 20% weniger Kern-Instabilität.", cost: 20, currency: "fp", requires: ["b2"], angle: 343, radius: 31, minor: true },
  { id: "b2b", path: "b", name: "Redundanz", desc: "Zusätzliche -5% Preisskalierung (stapelt mit Massenproduktion).", cost: 20, currency: "fp", requires: ["b2"], angle: 17, radius: 31, minor: true },
  { id: "b3a", path: "b", name: "Schwungrad-Speicher", desc: "Offline-Inaktivität generiert bis zu 12 Stunden lang 100% des normalen Ertrags.", cost: 50, currency: "fp", requires: ["b2"], angle: 338, radius: 38 },
  { id: "b3b", path: "b", name: "Notfall-Puffer", desc: "Kernschmelzen beschädigen 50% weniger Generatoren-Stufen.", cost: 50, currency: "fp", requires: ["b2"], angle: 22, radius: 38 },
  { id: "b4a1", path: "b", name: "Autonomes Netz", desc: "Generatoren steigern ihre Effizienz um +1% für jedes gekaufte Gebäude desselben Typs.", cost: 90, currency: "fp", requires: ["b3a"], angle: 327, radius: 48, mastery: true },
  { id: "b4a2", path: "b", name: "Traumproduktion", desc: "Offline-Ertrag steigt auf 130% des normalen Werts.", cost: 90, currency: "fp", requires: ["b3a"], angle: 349, radius: 48, mastery: true },
  { id: "b4b1", path: "b", name: "Präzisionsfertigung", desc: "Weitere -5% Preisskalierung (stapelt zusätzlich).", cost: 90, currency: "fp", requires: ["b3b"], angle: 11, radius: 48, mastery: true },
  { id: "b4b2", path: "b", name: "Failsafe-Kern", desc: "Reduziert den Joule-Verlust einer Kernschmelze von 25% auf 10%.", cost: 90, currency: "fp", requires: ["b3b"], angle: 33, radius: 48, mastery: true },

  // --- Pfad C: Quanten (Chance/Zufall) ---
  { id: "c1", path: "c", name: "Instabile Entladung", desc: "5% Chance, dass Klicks das 5-fache an Energie liefern (Kritischer Ertrag).", cost: 10, currency: "fp", requires: [], angle: 90, radius: 16 },
  { id: "c2", path: "c", name: "Funkenflug", desc: "Unregelmäßig erscheinen Energie-Funken. Anklicken gewährt 60 Sekunden passive Produktion sofort.", cost: 25, currency: "fp", requires: ["c1"], angle: 90, radius: 27 },
  { id: "c2a", path: "c", name: "Ladungspuffer", desc: "Energie-Funken gewähren 90 statt 60 Sekunden Ertrag.", cost: 20, currency: "fp", requires: ["c2"], angle: 73, radius: 31, minor: true },
  { id: "c2b", path: "c", name: "Kritische Dämpfung", desc: "Kritische Treffer erzeugen 30% weniger Kern-Instabilität.", cost: 20, currency: "fp", requires: ["c2"], angle: 107, radius: 31, minor: true },
  { id: "c3a", path: "c", name: "Polaritäts-Spitze", desc: "Kritische Treffer erhöhen die Krit-Chance für 3 Sekunden um +10% (stapelbar).", cost: 50, currency: "fp", requires: ["c2"], angle: 68, radius: 38 },
  { id: "c3b", path: "c", name: "Quantenrauschen", desc: "Generatoren erhalten eine eigene Basis-Krit-Chance von 2% pro Sekunde.", cost: 50, currency: "fp", requires: ["c2"], angle: 112, radius: 38 },
  { id: "c4a1", path: "c", name: "Quantensprung", desc: "Kritische Treffer erzeugen 0,1% der Kosten des teuersten aktiven Gebäudes als Bonus-Joule.", cost: 90, currency: "fp", requires: ["c3a"], angle: 57, radius: 48, mastery: true },
  { id: "c4a2", path: "c", name: "Kettenblitz", desc: "Ein kritischer Treffer hat 15% Chance, sofort einen weiteren Klick auszulösen.", cost: 90, currency: "fp", requires: ["c3a"], angle: 79, radius: 48, mastery: true },
  { id: "c4b1", path: "c", name: "Rauschverstärker", desc: "Die passive Basis-Krit-Chance steigt von 2% auf 5%.", cost: 90, currency: "fp", requires: ["c3b"], angle: 101, radius: 48, mastery: true },
  { id: "c4b2", path: "c", name: "Perfekte Kontrolle", desc: "Kritische Treffer erzeugen keine Kern-Instabilität mehr.", cost: 90, currency: "fp", requires: ["c3b"], angle: 123, radius: 48, mastery: true },

  // --- Pfad D: Entropie (Prestige/Meta) ---
  { id: "d1", path: "d", name: "Rest-Spannung", desc: "Starte nach einem Kollaps mit 10% der vorherigen Generatoren-Stufen.", cost: 5, currency: "entropy", requires: [], angle: 270, radius: 18 },
  { id: "d2", path: "d", name: "Katalysator", desc: "Jeder Punkt Entropie erhöht das Generieren von Forschungspunkten um +2%.", cost: 5, currency: "entropy", requires: ["d1"], angle: 270, radius: 31 },
  { id: "d3a", path: "d", name: "Speicher-Expansion", desc: "Schaltet die zweite Skilltree-Insel frei und gewährt +10% Gesamtproduktion.", cost: 15, currency: "entropy", requires: ["d2"], angle: 250, radius: 44 },
  { id: "d3b", path: "d", name: "Temporal-Anker", desc: "Erhöht die maximale Offline-Dauer um weitere 6 Stunden.", cost: 15, currency: "entropy", requires: ["d2"], angle: 290, radius: 44 },

  // --- Brücken: Synergien zwischen den Pfaden ---
  { id: "ab", path: "bridge", name: "Kinematische Kopplung", desc: "Jeder Klick erhöht die Produktionsgeschwindigkeit aller Generatoren für 5s um +0,5% (stapelbar).", cost: 40, currency: "fp", requires: ["a2", "b2"], angle: 255, radius: 21 },
  { id: "ac", path: "bridge", name: "Kritische Kette", desc: "Erreicht der Kombo-Zähler 50, ist der nächste Klick zu 100% kritisch mit 10-fachem Multiplikator.", cost: 60, currency: "fp", requires: ["a3a", "c3b"], angle: 135, radius: 21 },
  { id: "bc", path: "bridge", name: "Automatisierte Entladung", desc: "Passive Generatoren können nun ebenfalls kritische Treffer auslösen (halbe Wahrscheinlichkeit des manuellen Werts).", cost: 40, currency: "fp", requires: ["b2", "c2"], angle: 45, radius: 21 },

  // --- Zweite Insel: permanente Relikte (nach Speicher-Expansion) ---
  { id: "island1", path: "island", name: "Temporal-Injektor", desc: "Schaltet den Sonder-Boost „Zeitraffer“ frei.", cost: 25, currency: "entropy", requires: ["d3a"] },
  { id: "island2", path: "island", name: "Feldverstärker", desc: "+8% globale Gesamtproduktion (stapelt mit Speicher-Expansion).", cost: 40, currency: "entropy", requires: ["island1"] },
  { id: "island3", path: "island", name: "Kompressionskern", desc: "Kern-Instabilität steigt 20% langsamer.", cost: 60, currency: "entropy", requires: ["island2"] },
  { id: "island4", path: "island", name: "Ewiger Kern", desc: "Verdoppelt die maximale Offline-Dauer.", cost: 100, currency: "entropy", requires: ["island3"], mastery: true },
];

const ABILITIES = [
  { id: "stabilize", name: "Notstabilisierung", icon: "⛊", desc: "Reduziert die Kern-Instabilität sofort um 40 Punkte.", baseCooldown: 30000, alwaysUnlocked: true },
  { id: "overload", name: "Überladungsstoß", icon: "⚡", desc: "Verdreifacht die Klick-Energie für 8 Sekunden — erhöht dabei die Instabilität.", baseCooldown: 45000, duration: 8000, alwaysUnlocked: true },
  { id: "timewarp", name: "Zeitraffer", icon: "⏱", desc: "Erzeugt sofort 30 Sekunden des aktuellen passiven Ertrags.", baseCooldown: 90000, requiresSkill: "island1" },
];

function defaultState() {
  const generators = {};
  GENERATORS.forEach(g => { generators[g.id] = 0; });
  const abilityCooldowns = {};
  ABILITIES.forEach(a => { abilityCooldowns[a.id] = 0; });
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
    instability: 0,
    abilityCooldowns,
    overloadActiveUntil: 0,
    meltdownCount: 0,
    devUnlimited: false,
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
      abilityCooldowns: Object.assign(base.abilityCooldowns, parsed.abilityCooldowns || {}),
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

function generatorInfo(id) { return GENERATORS.find(g => g.id === id); }

function costGrowth() {
  let g = 1.15;
  if (hasSkill("b2")) g -= 0.15 * 0.05;
  if (hasSkill("b2b")) g -= 0.15 * 0.05;
  if (hasSkill("b4b1")) g -= 0.15 * 0.05;
  return g;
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
  if (hasSkill("c3a")) c += activeCritBuffCount() * 0.10;
  return Math.min(c, 1);
}

function passiveBaseCritChance() {
  if (hasSkill("c4b1")) return 0.05;
  if (hasSkill("c3b")) return 0.02;
  return 0;
}

function globalMultiplier() {
  let m = 1;
  if (hasSkill("d3a")) m += 0.10;
  if (hasSkill("island2")) m += 0.08;
  return m;
}

function comboCap() {
  return hasSkill("a4b1") ? 75 : 50;
}

function instabilityPenalty() {
  if (state.instability >= 80) return 0.75;
  if (state.instability >= 50) return 0.9;
  return 1;
}

function joulePerSecond() {
  let total = 0;
  GENERATORS.forEach(g => {
    const count = state.generators[g.id] || 0;
    if (count <= 0) return;
    let prod = count * g.baseProd;
    if (hasSkill("b4a1")) prod *= (1 + count * 0.01);
    total += prod;
  });
  total *= 1 + (hasSkill("b1") ? 0.15 : 0);
  total *= 1 + (hasSkill("ab") ? activeAbBuffCount() * 0.005 : 0);
  total *= globalMultiplier();
  total *= instabilityPenalty();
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

function addInstability(amount) {
  if (amount <= 0) return;
  if (hasSkill("island3")) amount *= 0.8;
  state.instability = Math.min(100, state.instability + amount);
}

// ---------- Click handling ----------

function onCoreClick() {
  const now = Date.now();
  const comboWindow = 500 + (hasSkill("a2b") ? 200 : 0);
  const cap = comboCap();
  const prevCombo = state.combo;

  if (hasSkill("a2")) {
    state.combo = (now - state.lastClickTime <= comboWindow) ? Math.min(cap, state.combo + 1) : 1;
  }
  state.lastClickTime = now;

  const comboMult = hasSkill("a2") ? 1 + state.combo * 0.01 : 1;
  let clickMult = hasSkill("a1") ? 1.25 : 1;
  if (hasSkill("a2a")) clickMult *= 1.05;
  if (now < state.overloadActiveUntil) clickMult *= 3;
  if (hasSkill("a3b") && state.combo > 0 && state.combo % 10 === 0) clickMult *= 2;
  const basePower = 1 * clickMult * comboMult;

  let isCrit = false;
  let critMult = 1;
  let guaranteed = false;

  if (hasSkill("ac") && state.combo >= 50) guaranteed = true;
  const critChance = getClickCritChance();
  if (guaranteed || (hasSkill("c1") && Math.random() < critChance)) {
    isCrit = true;
    critMult = guaranteed ? 10 : 5;
    if (guaranteed) state.combo = 0;
    if (hasSkill("c3a")) state.critBuffs.push(now + C3_BUFF_MS);
  }

  let gained = basePower * critMult;

  if (hasSkill("a4a1")) gained += joulePerSecond() * 0.05;
  if (hasSkill("ab")) state.abBuffs.push(now + AB_BUFF_MS);
  if (isCrit && hasSkill("c4a1")) gained += mostExpensiveActiveGeneratorCost() * 0.001;

  if (isCrit && !hasSkill("c4b2")) {
    let critInstab = 2;
    if (hasSkill("c2b")) critInstab *= 0.7;
    addInstability(critInstab);
  }

  if (hasSkill("a3a")) {
    ABILITIES.forEach(ab => {
      state.abilityCooldowns[ab.id] = Math.max(now, (state.abilityCooldowns[ab.id] || 0) - 200);
    });
  }

  if (hasSkill("a4b2") && prevCombo < 50 && state.combo >= 50) {
    ABILITIES.forEach(ab => { state.abilityCooldowns[ab.id] = 0; });
    toast("Perfekte Synchronität! Alle Sonder-Boosts sind bereit.");
  }

  addJoule(gained);
  playCoreFeedback(isCrit);
  renderTopbar();
  renderHome();

  if (isCrit && hasSkill("c4a2") && Math.random() < 0.15) {
    setTimeout(onCoreClick, 60);
  }
}

function playCoreFeedback(isCrit) {
  const core = document.getElementById("core");
  const pulse = document.createElement("div");
  pulse.className = "click-pulse";
  core.appendChild(pulse);
  setTimeout(() => pulse.remove(), 550);
  spawnClickParticles(isCrit);
  if (isCrit) {
    core.classList.add("crit");
    setTimeout(() => core.classList.remove("crit"), 250);
  }
}

function spawnClickParticles(isCrit) {
  const core = document.getElementById("core");
  const rect = core.getBoundingClientRect();
  const cx = rect.width / 2, cy = rect.height / 2;
  const count = isCrit ? 16 : 7;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "core-particle" + (isCrit ? " crit" : "");
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * (isCrit ? 100 : 60);
    p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    p.style.left = cx + "px";
    p.style.top = cy + "px";
    core.appendChild(p);
    setTimeout(() => p.remove(), 700);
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

  let instabGain = Math.min(5, n * 0.15);
  if (hasSkill("b2a")) instabGain *= 0.8;
  addInstability(instabGain);

  save();
  renderGenerators();
  renderTopbar();
  renderHome();
}

function renderGenerators() {
  const list = document.getElementById("generator-list");
  list.innerHTML = "";
  GENERATORS.forEach((g, idx) => {
    const count = state.generators[g.id] || 0;
    let n = 1;
    if (buyMode === "10") n = 10;
    if (buyMode === "max") n = Math.max(1, maxAffordable(g.id, count, state.joule));
    const cost = generatorBulkCost(g.id, count, n);
    const affordable = state.joule >= cost && (buyMode !== "max" || maxAffordable(g.id, count, state.joule) > 0);

    const row = document.createElement("div");
    row.className = "generator" + (affordable ? "" : " unaffordable");
    row.style.setProperty("--tier-hue", (idx * 34) % 360);
    row.innerHTML = `
      <div class="g-tier">${idx + 1}</div>
      <div class="g-main">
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
  if ((skill.path === "d" || skill.path === "island") && !state.hasCollapsedOnce) return false;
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
  renderAbilities();
}

let treeBuilt = false;

function buildSkilltree() {
  const svg = document.getElementById("tree-lines");
  const nodesLayer = document.getElementById("tree-nodes");
  svg.innerHTML = "";
  nodesLayer.querySelectorAll(".skill-node").forEach(n => n.remove());

  const mainSkills = SKILLS.filter(s => s.path !== "island");

  mainSkills.forEach(skill => {
    skill.requires.forEach(reqId => {
      const req = skillById(reqId);
      if (!req || req.path === "island") return;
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

  mainSkills.forEach(skill => {
    const pos = polarPos(skill.angle, skill.radius);
    const node = document.createElement("div");
    node.className = "skill-node path-" + skill.path + (skill.mastery ? " mastery" : "") + (skill.minor ? " minor" : "");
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

function buildIslandPanel() {
  const container = document.getElementById("island-nodes");
  container.innerHTML = "";
  const labels = ["I", "II", "III", "IV"];
  SKILLS.filter(s => s.path === "island").forEach((skill, idx) => {
    const node = document.createElement("div");
    node.className = "skill-node path-island" + (skill.mastery ? " mastery" : "");
    node.textContent = labels[idx] || (idx + 1);
    node.dataset.id = skill.id;
    node.addEventListener("click", () => {
      selectedSkillId = skill.id;
      renderSkilltree();
    });
    container.appendChild(node);
  });
}

function renderSkilltree() {
  if (!treeBuilt) { buildSkilltree(); buildIslandPanel(); }

  SKILLS.forEach(skill => {
    const node = document.querySelector(`.skill-node[data-id="${skill.id}"]`);
    if (!node) return;
    if (skill.path !== "island") {
      const visible = isVisible(skill);
      node.style.display = visible ? "flex" : "none";
    }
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

  document.getElementById("island-panel").classList.toggle("visible", hasSkill("d3a"));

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
  const lockedByPrestige = (skill.path === "d" || skill.path === "island") && !state.hasCollapsedOnce;

  let statusLine = "";
  if (unlocked) statusLine = "Freigeschaltet";
  else if (lockedByPrestige) statusLine = "Erfordert einen Reaktor-Kollaps";
  else if (missingReqs.length) statusLine = "Erfordert: " + missingReqs.map(r => skillById(r).name).join(", ");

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

// ---------- Abilities ----------

function abilityUnlocked(ab) {
  return ab.alwaysUnlocked || (ab.requiresSkill && hasSkill(ab.requiresSkill));
}

function canActivateAbility(ab) {
  return abilityUnlocked(ab) && Date.now() >= (state.abilityCooldowns[ab.id] || 0);
}

function activateAbility(id) {
  const ab = ABILITIES.find(a => a.id === id);
  if (!ab || !canActivateAbility(ab)) return;
  const now = Date.now();
  state.abilityCooldowns[id] = now + ab.baseCooldown;

  if (id === "stabilize") {
    state.instability = Math.max(0, state.instability - 40);
    toast("Notstabilisierung aktiviert: -40 Instabilität.");
  } else if (id === "overload") {
    const duration = ab.duration * (hasSkill("a4a2") ? 1.5 : 1);
    state.overloadActiveUntil = now + duration;
    toast(`Überladungsstoß aktiviert! Klick-Energie x3 für ${(duration / 1000).toFixed(0)}s.`);
  } else if (id === "timewarp") {
    const bonus = joulePerSecond() * 30;
    addJoule(bonus);
    toast(`Zeitraffer: +${formatNumber(bonus)} Joule.`);
  }

  save();
  renderAbilities();
  renderTopbar();
  renderHome();
}

let abilitiesBuilt = false;

function buildAbilities() {
  const row = document.getElementById("abilities-row");
  row.innerHTML = "";
  ABILITIES.forEach(ab => {
    const btn = document.createElement("button");
    btn.className = "ability-btn";
    btn.dataset.id = ab.id;
    btn.title = ab.desc;
    btn.innerHTML = `
      <span class="ab-icon">${ab.icon}</span>
      <span class="ab-name">${ab.name}</span>
      <span class="ab-cd">Bereit</span>
      <span class="ab-progress"></span>
    `;
    btn.addEventListener("click", () => activateAbility(ab.id));
    row.appendChild(btn);
  });
  abilitiesBuilt = true;
}

function renderAbilities() {
  if (!abilitiesBuilt) buildAbilities();
  const now = Date.now();
  ABILITIES.forEach(ab => {
    const btn = document.querySelector(`.ability-btn[data-id="${ab.id}"]`);
    if (!btn) return;
    const unlocked = abilityUnlocked(ab);
    const readyAt = state.abilityCooldowns[ab.id] || 0;
    const remaining = Math.max(0, readyAt - now);
    const ready = remaining <= 0;

    btn.classList.toggle("locked", !unlocked);
    btn.disabled = !unlocked || !ready;

    const cdEl = btn.querySelector(".ab-cd");
    const progEl = btn.querySelector(".ab-progress");
    if (!unlocked) {
      cdEl.textContent = "Gesperrt";
      progEl.style.width = "0%";
    } else if (!ready) {
      cdEl.textContent = (remaining / 1000).toFixed(1) + "s";
      const pct = 100 - (remaining / ab.baseCooldown) * 100;
      progEl.style.width = Math.max(0, Math.min(100, pct)) + "%";
    } else {
      cdEl.textContent = "Bereit";
      progEl.style.width = "100%";
    }
  });
}

// ---------- Instability / Meltdown ----------

function triggerMeltdown() {
  const lossFactor = hasSkill("b4b2") ? 0.10 : 0.25;
  const lossJoule = state.joule * lossFactor;
  state.joule -= lossJoule;

  let bestId = null, bestCount = -1;
  GENERATORS.forEach(g => {
    const c = state.generators[g.id] || 0;
    if (c > bestCount) { bestCount = c; bestId = g.id; }
  });
  let damagedText = "";
  if (bestId && bestCount > 0) {
    const damageFactor = hasSkill("b3b") ? 0.05 : 0.1;
    const loss = Math.ceil(bestCount * damageFactor);
    state.generators[bestId] = Math.max(0, bestCount - loss);
    damagedText = ` ${generatorInfo(bestId).name} verliert ${loss} Stufen.`;
  }

  state.instability = 35;
  state.meltdownCount += 1;
  toast(`⚠ Kernschmelze! -${formatNumber(lossJoule)} J.${damagedText}`);
  triggerMeltdownEffect();
  save();
}

function triggerMeltdownEffect() {
  document.body.classList.add("meltdown-flash");
  setTimeout(() => document.body.classList.remove("meltdown-flash"), 700);
  const core = document.getElementById("core");
  core.classList.add("shake");
  setTimeout(() => core.classList.remove("shake"), 500);
}

function updateInstabilityGauge() {
  const val = document.getElementById("instability-value");
  const fill = document.getElementById("instability-fill");
  if (!val || !fill) return;
  val.textContent = state.instability.toFixed(0) + "%";
  fill.style.width = state.instability + "%";
  fill.classList.toggle("warn", state.instability >= 50 && state.instability < 80);
  fill.classList.toggle("critical", state.instability >= 80);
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
  state.instability = 0;
  state.overloadActiveUntil = 0;

  GENERATORS.forEach(g => {
    state.generators[g.id] = hasSkill("d1") ? Math.floor(prevCounts[g.id] * 0.10) : 0;
  });

  unlockedSet = new Set(Array.from(unlockedSet).filter(id => {
    const s = skillById(id);
    return s.path === "d" || s.path === "island";
  }));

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
  const y = 120 + Math.random() * (window.innerHeight - 320);
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.addEventListener("click", () => {
    const seconds = hasSkill("c2a") ? 90 : 60;
    const bonus = joulePerSecond() * seconds;
    addJoule(bonus);
    addInstability(1);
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
  setTimeout(() => el.remove(), 3200);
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
  updateInstabilityGauge();
  renderAbilities();
  document.getElementById("core").classList.toggle("overloaded", Date.now() < state.overloadActiveUntil);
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

  let passiveCritChance = 0;
  if (hasSkill("bc") && hasSkill("c1")) passiveCritChance += getClickCritChance() / 2;
  passiveCritChance += passiveBaseCritChance();
  if (passiveCritChance > 0 && Math.random() < passiveCritChance * dt) {
    produced *= 5;
  }
  addJoule(produced);

  const comboWindow = 500 + (hasSkill("a2b") ? 200 : 0);
  if (hasSkill("a2") && now - state.lastClickTime > comboWindow) {
    state.combo = 0;
  }

  const fpGain = fpPerSecond() * dt;
  state.fp += fpGain;
  state.totalFpEver += fpGain;

  const decayRate = 1.2 * (hasSkill("b1") ? 1.5 : 1);
  state.instability = Math.max(0, state.instability - decayRate * dt);

  if (hasSkill("a2") && state.combo >= 30) addInstability(0.3 * dt);
  if (now < state.overloadActiveUntil) addInstability(3 * dt);

  if (state.instability >= 100) triggerMeltdown();

  if (state.devUnlimited) {
    state.joule = DEV_JOULE;
    state.fp = DEV_FP;
    state.entropy = DEV_ENTROPY;
  }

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

function maxOfflineMs() {
  let base = BASE_OFFLINE_MS + (hasSkill("d3b") ? 6 * 60 * 60 * 1000 : 0);
  return hasSkill("island4") ? base * 2 : base;
}

function applyOfflineProgress() {
  const elapsedMs = Date.now() - (state.lastSeen || Date.now());
  if (elapsedMs < 5000) return;
  const hint = document.getElementById("offline-hint");
  if (!hasSkill("b3a")) {
    hint.textContent = "Schalte Schwungrad-Speicher (Pfad Automation) frei, um Offline-Fortschritt zu erhalten.";
    return;
  }
  const cappedMs = Math.min(elapsedMs, maxOfflineMs());
  const seconds = cappedMs / 1000;
  const offlineRate = hasSkill("b4a2") ? 1.3 : 1.0;
  const gained = joulePerSecond() * seconds * offlineRate;
  addJoule(gained);
  const hours = (cappedMs / 3600000).toFixed(1);
  hint.textContent = `Willkommen zurück! Offline für ${hours}h: +${formatNumber(gained)} Joule.`;
  toast(`Offline-Ertrag: +${formatNumber(gained)} Joule`);
}

// ---------- Developer Tools ----------

function devToggleUnlimited() {
  state.devUnlimited = !state.devUnlimited;
  if (state.devUnlimited) {
    state.joule = DEV_JOULE;
    state.fp = DEV_FP;
    state.entropy = DEV_ENTROPY;
  }
  save();
  renderAll();
  renderDevPanel();
  toast(state.devUnlimited ? "Dev: Unbegrenzte Ressourcen aktiviert." : "Dev: Unbegrenzte Ressourcen deaktiviert.");
}

function devAddCurrency(type, amount) {
  if (type === "joule") addJoule(amount);
  if (type === "fp") { state.fp += amount; state.totalFpEver += amount; }
  if (type === "entropy") state.entropy += amount;
  save();
  renderTopbar();
  renderHome();
  renderPrestige();
}

function devUnlockAllSkills() {
  state.hasCollapsedOnce = true;
  SKILLS.forEach(s => unlockedSet.add(s.id));
  save();
  renderAll();
  toast("Dev: Alle Skills freigeschaltet.");
}

function devLockAllSkills() {
  unlockedSet = new Set();
  save();
  renderAll();
  toast("Dev: Alle Skills zurückgesetzt.");
}

function devForceMeltdown() {
  triggerMeltdown();
  renderAll();
}

function devResetCooldowns() {
  ABILITIES.forEach(ab => { state.abilityCooldowns[ab.id] = 0; });
  state.overloadActiveUntil = 0;
  save();
  renderAbilities();
  toast("Dev: Alle Abklingzeiten zurückgesetzt.");
}

function renderDevPanel() {
  const btn = document.getElementById("dev-unlimited-toggle");
  if (!btn) return;
  btn.textContent = state.devUnlimited ? "Unbegrenzte Ressourcen: EIN" : "Unbegrenzte Ressourcen: AUS";
  btn.classList.toggle("on", state.devUnlimited);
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
      abilityCooldowns: Object.assign(base.abilityCooldowns, parsed.abilityCooldowns || {}),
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

  document.getElementById("dev-unlimited-toggle").addEventListener("click", devToggleUnlimited);
  document.getElementById("dev-add-joule").addEventListener("click", () => devAddCurrency("joule", 1e6));
  document.getElementById("dev-add-fp").addEventListener("click", () => devAddCurrency("fp", 1e4));
  document.getElementById("dev-add-entropy").addEventListener("click", () => devAddCurrency("entropy", 100));
  document.getElementById("dev-unlock-all").addEventListener("click", devUnlockAllSkills);
  document.getElementById("dev-lock-all").addEventListener("click", devLockAllSkills);
  document.getElementById("dev-meltdown").addEventListener("click", devForceMeltdown);
  document.getElementById("dev-reset-cooldowns").addEventListener("click", devResetCooldowns);

  buildSkilltree();
  buildIslandPanel();
  buildAbilities();
  renderAll();
  renderDevPanel();
  save();

  setInterval(tickWrapper, TICK_MS);
  window.addEventListener("beforeunload", save);
}

document.addEventListener("DOMContentLoaded", init);
})();
