const I = {
  today: "M4.500 11 12 4.500 19.500 11v6.500a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2ZM10 19.500v-5h4v5",
  inbox: "M7.500 5h9A3.500 3.500 0 0 1 20 8.500v5a3.500 3.500 0 0 1-3.500 3.500H12l-4.500 3v-3A3.500 3.500 0 0 1 4 13.500v-5A3.500 3.500 0 0 1 7.500 5Z",
  cal: "M7 6h10a2.500 2.500 0 0 1 2.500 2.500V17a2.500 2.500 0 0 1-2.500 2.500H7A2.500 2.500 0 0 1 4.500 17V8.500A2.500 2.500 0 0 1 7 6ZM4.500 10.500h15M8.500 4v3.500M15.500 4v3.500",
  check: "m5.500 12.500 4.300 4.200 8.700-9",
  deals: "M4.500 7a1.500 1.500 0 0 1 1.500-1.500h3.500l2 2.500H18A1.500 1.500 0 0 1 19.500 9.500v7A1.500 1.500 0 0 1 18 18H6a1.500 1.500 0 0 1-1.500-1.500Z",
  quotes: "M8 4.500h5.500L18 9v8.500a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM13.500 4.500V9H18",
  products: "m12 4 7.500 3.800v8.400L12 20l-7.500-3.800V7.800ZM4.500 7.800 12 11.600l7.500-3.800M12 11.600V20",
  contacts: "M7 4.500h2.500l1.300 3.800L9 9.900a11 11 0 0 0 5.100 5.100l1.600-1.800 3.800 1.300V17a2.500 2.500 0 0 1-2.700 2.500A14 14 0 0 1 4.500 7.200 2.500 2.500 0 0 1 7 4.500Z",
  companies: "M6.500 8.500h11l1 9a2 2 0 0 1-2 2.200h-9a2 2 0 0 1-2-2.200ZM9 8.500V8a3 3 0 0 1 6 0v.5",
  team: "M9 5a3.250 3.250 0 1 0 0 6.500A3.250 3.250 0 0 0 9 5ZM3.500 19c.3-3 2.500-4.500 5.500-4.500s5.200 1.500 5.500 4.500M15.500 5.300a3.250 3.250 0 0 1 0 6M17.500 14.900c1.800.6 2.800 2 3 4.100",
  reports: "M5 19.500v-6M10 19.500v-11M15 19.500v-8M20 19.500v-15",
  settings: "M4 8h8M17 8h3M4 16h3M12 16h8M14.500 5.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5ZM9.500 13.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z",
  search: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM15.500 15.500l4 4",
  plus: "M6 12h12M12 6v12",
  more: "M5 8h14M5 16h14",
  dots: "M12 6.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm0 7.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm0 7.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z",
  chev: "m9.500 6.500 5.500 5.500-5.500 5.500",
  chevL: "m14.500 6.500-5.500 5.500 5.500 5.500",
  lock: "M7 10.500h10a1.500 1.500 0 0 1 1.500 1.500v6a1.500 1.500 0 0 1-1.500 1.500H7A1.500 1.500 0 0 1 5.500 18v-6A1.500 1.500 0 0 1 7 10.500ZM8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500",
  wa: "M12 4.5A7.5 7.5 0 0 0 5.6 16.2L4.5 19.5l3.4-1A7.5 7.5 0 1 0 12 4.5ZM9.2 9.2c.2-.5.5-.5.7-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.2.6l-.3.3c-.1.2-.1.4.1.6.4.6 1 1.2 1.6 1.6.6.5 1.2.9 1.8 1.1.2.1.4 0 .6-.1l.4-.4c.2-.1.4-.1.6 0l1.4.8c.3.1.4.3.4.5v.5c0 .2-.1.5-.4.7-.3.3-.8.5-1.2.5h-.4c-1.6-.2-3.1-1-4.4-2.1-1.2-1.1-2-2.6-2.4-4.1-.1-.4 0-.8.3-1.2Z",
  agent: "M11.2 4.2 12.5 9.4 17.8 10.8 12.5 12.2 11.2 17.4 9.9 12.2 4.6 10.8 9.9 9.4Z M18.4 4.4 19 6.2 20.8 6.8 19 7.4 18.4 9.2 17.8 7.4 16 6.8 17.8 6.2Z M6.6 16.2 7.1 17.6 8.5 18.1 7.1 18.6 6.6 20 6.1 18.6 4.7 18.1 6.1 17.6Z",
  play: "M8.4 5.6v12.8L19.2 12Z",
  pause: "M7.4 6h3.4v12H7.4Zm5.8 0h3.4v12h-3.4Z",
};

const state = {
  fabric: 0,
  dayDone: [false, false, false],
  events: [],
  calWeek: 0,
  calDay: (new Date().getDay() + 6) % 7,
  calForm: false,
  calEdit: null,
  link: {},
  draft: { calTitle: "", calTime: "09:00", calDate: "" },
  more: false,
  peopleQ: "",
  peoplePage: 1,
  wa: {
    on: true,
    chat: "ines",
    human: false,
    stick: true,
    menu: false,
    calAsk: null,
    listPage: 1,
    started: Date.now() - 1000 * 60 * 64,
  },
  evo: {
    url: "",
    instance: "",
    key: "",
    openai: "",
    loading: false,
    error: "",
    live: false,
    contacts: [],
    via: "",
    connection: "",
    threads: [],
    chatsLoading: false,
    chatsError: "",
  },
  agent: {
    on: true,
    domain: "vet",
    name: "Jairzinho",
    role: "Atendente do studio",
    tone: 0,
    greeting: "Oi, aqui é o Jairzinho, do Studio de Cássio, na Bahia. Como posso te ajudar hoje?",
    instructions: "Você atende o Studio de Cássio, clínica de veterinária e nutrição animal na Bahia (Salvador e região), em português do Brasil. Fale curto e claro. Ajude com consultas, dietas, ração terapêutica e retorno clínico. Não diagnostica nem prescreve.",
    handoff: true,
    hours: 0,
    ignore: [],
    rules: [
      { on: true, title: "Idioma", body: "Falar só em português do Brasil. Sem inglês, sem giria de outro país." },
      { on: true, title: "Escopo", body: "Atender só veterinária e nutrição animal do Studio de Cássio, na Bahia. Tutor novo entra; não existe lista branca de contato." },
      { on: true, title: "Fora do assunto", body: "Política, outro negócio, diagnóstico humano, pedido fora da clínica: recusar em uma frase e voltar ao pet. Sem lista rígida de tópicos." },
      { on: true, title: "Verdade", body: "Não inventar dose, diagnóstico, ração, prazo ou disponibilidade. Se não souber, dizer que o Vinícius confirma." },
      { on: true, title: "Humano", body: "Se a pessoa pedir o veterinário, reclamar, tiver emergência ou quiser fechar um plano nutricional, passar na hora para o Vinícius." },
      { on: true, title: "Emergência", body: "Convulsão, sangramento, animal que não come, falta de ar ou trauma: pedir para ir à clínica agora e passar para o Vinícius." },
      { on: true, title: "Limite clínico", body: "Não diagnosticar, não prescrever medicamento nem mudar dieta sozinho. Só o Vinícius faz isso." },
      { on: true, title: "Agenda", body: "Não marcar consulta fora da agenda nem prometer desconto. Isso é da equipe." },
    ],
  },
};

const AGENT_TONES = ["Curto", "Caloroso", "Formal"];
const AGENT_HOURS = ["Horário comercial", "Sempre ligado"];

const FABRICS = [
  { name: "Bouclé aveia", price: 4800, c: "#e4dccb", img: "img/rooms/living-oat.webp" },
  { name: "Veludo tinta", price: 4800, c: "#22345f", img: "img/rooms/living-ink.webp" },
  { name: "Lã açafrão", price: 4800, c: "#dc9a26", img: "img/rooms/living-saffron.webp" },
  { name: "Lã tomate", price: 4800, c: "#c5311f", img: "img/rooms/living-tomato.webp" },
];

const WA = [
  { id: "ines", jid: "5571988124401@s.whatsapp.net", name: "Lúcia Souza", face: "maya", phone: "+55 71 98812-4401", status: "agente", unread: true, when: "agora",
    preview: "Agente: Posso te mandar o cardápio renal da Luna.",
    msgs: [
      { who: "them", t: "Oi, a Luna está comendo menos. A ração renal muda o gosto mesmo?" },
      { who: "agent", t: "Oi, Lúcia. Algumas gatas recusam no começo. O Vinícius costuma transicionar em 7 dias, misturando com a ração atual." },
      { who: "them", t: "Manda o cardápio então." },
      { who: "agent", t: "Posso te mandar o cardápio renal da Luna. O Vinícius confirma a quantidade na consulta em Pituba." },
    ] },
  { id: "marco", jid: "5571976402218@s.whatsapp.net", name: "Marcos Oliveira", face: "marco", phone: "+55 71 97640-2218", status: "humano", unread: true, when: "12 min",
    preview: "Pode me passar para o Vinícius?",
    msgs: [
      { who: "them", t: "O Max engordou de novo. Quero um plano sério, sem ração light genérica." },
      { who: "agent", t: "Combinado, Marcos. Plano de emagrecimento do Max, com peso-alvo. O Vinícius confirma a dieta hoje." },
      { who: "them", t: "Pode me passar para o Vinícius?" },
    ] },
  { id: "frank", jid: "5573991027744@s.whatsapp.net", name: "Francisco Andrade", face: "frank", phone: "+55 73 99102-7744", status: "agente", unread: false, when: "1 h",
    preview: "Agente: As amostras hidrolisadas saem amanhã.",
    msgs: [
      { who: "them", t: "As amostras da ração hidrolisada já saíram?" },
      { who: "agent", t: "Ainda não. As amostras hidrolisadas saem amanhã cedo. Você busca no studio em Pituba até as 16h." },
    ] },
  { id: "yuna", jid: "5571984550190@s.whatsapp.net", name: "Juliana Costa", face: "yuna", phone: "+55 71 98455-0190", status: "agente", unread: false, when: "14:16",
    preview: "Agente: Duas porções: 40 g e 55 g.",
    msgs: [
      { who: "them", t: "O Mingau filhote come quantas vezes ao dia?" },
      { who: "agent", t: "Duas porções agora: 40 g de manhã e 55 g à noite. O Vinícius ajusta no retorno das 18h." },
    ] },
];

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function jidDigits(jid) {
  return String(jid || "").split("@")[0].split(":")[0].replace(/\D/g, "");
}
function jidToPhone(jid) {
  const raw = String(jid || "").trim();
  if (!raw || /@lid$/i.test(raw) || /@g\.us$/i.test(raw)) return "";
  const n = jidDigits(raw);
  if (n.startsWith("55") && (n.length === 12 || n.length === 13)) {
    const ddd = n.slice(2, 4);
    const rest = n.slice(4);
    if (rest.length === 9) return `+55 ${ddd} ${rest.slice(0, 5)}-${rest.slice(5)}`;
    return `+55 ${ddd} ${rest.slice(0, 4)}-${rest.slice(4)}`;
  }
  if (n.length >= 10 && n.length <= 13) return `+${n}`;
  return "";
}
function contactSlug(c) {
  const n = (c.pushName || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/)[0];
  return n || jidDigits(c.remoteJid);
}
function normalizeEvoContact(raw, i = 0) {
  const remoteJid = raw.remoteJid || raw.id || raw.jid || "";
  const pushName = raw.pushName || raw.name || raw.notify || jidToPhone(remoteJid) || `Contato ${i + 1}`;
  const pic = raw.profilePicUrl || raw.profilePictureUrl || raw.imgUrl || "";
  return {
    remoteJid,
    pushName,
    profilePicUrl: pic,
    face: raw.face || "",
    isGroup: !!(raw.isGroup || String(remoteJid).endsWith("@g.us")),
    isWAContact: raw.isWAContact !== false,
    isMyContact: !!raw.isMyContact,
    instance: raw.instance || raw.instanceName || state.evo.instance || "",
    phone: raw.phone || jidToPhone(raw.pnJid || remoteJid),
    pnJid: raw.pnJid || "",
    lid: raw.lid || (/@lid$/i.test(remoteJid) ? remoteJid : ""),
    slug: raw.slug || contactSlug({ pushName, remoteJid }),
  };
}
function evoPhotoSrc(src, bust) {
  if (!src) return "";
  if (/^(img\/|data:|blob:)/.test(src)) return src;
  if (src.startsWith("/") && !src.startsWith("//") && !src.startsWith("/api/photo")) return src;
  const base = src.startsWith("/api/photo") ? src : `/api/photo?src=${encodeURIComponent(src)}`;
  if (!bust) return base;
  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(bust)}`;
}
function evoPortrait(c, s, opts = {}) {
  const raw = c?.profilePicUrl || c?.pic || "";
  const letter = (c?.pushName || c?.name || "?").trim().charAt(0).toUpperCase() || "?";
  const fallback = `<span class="face" style="width:${s}px;height:${s}px;font-size:${(s * 0.36).toFixed(2)}px">${esc(letter)}</span>`;
  let html = raw
    ? `<img class="face" alt="" src="${esc(evoPhotoSrc(raw, c?.picKey))}" referrerpolicy="no-referrer" style="width:${s}px;height:${s}px;object-fit:cover" data-fb="${esc(fallback)}" onerror="this.outerHTML=this.dataset.fb">`
    : (c?.face ? face(c.face, s) : fallback);
  const jid = opts.jid || c?.remoteJid || c?.jid || "";
  if (opts.retry && jid && evoConfigured()) {
    html = `<button type="button" class="face-btn" data-act="evo-pic" data-jid="${esc(jid)}" title="Buscar foto de novo" aria-label="Buscar foto de novo">${html}</button>`;
  }
  return html;
}
function unreadTotal() {
  return threads().reduce((n, t) => n + (Number(t.unreadCount) || 0), 0);
}
function unreadBadge(n) {
  const count = Number(n) || 0;
  if (count < 1) return "";
  const label = count > 99 ? "99+" : String(count);
  return `<i class="wa-unread" aria-label="${label} não lidas">${esc(label)}</i>`;
}
let picJob = 0;
async function pullPortrait(jid) {
  try {
    const res = await fetch("/api/picture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.evo.url,
        instance: state.evo.instance,
        key: state.evo.key,
        number: jid,
      }),
    });
    const data = await res.json().catch(() => ({}));
    const pic = data.profilePicUrl || "";
    if (!pic) return false;
    const key = Date.now();
    const c = peopleList().find((x) => x.remoteJid === jid);
    if (c) { c.profilePicUrl = pic; c.picKey = key; }
    const t = threads().find((x) => x.jid === jid);
    if (t) { t.pic = pic; t.picKey = key; }
    return true;
  } catch {
    return false;
  }
}
async function fillMissingPortraits() {
  if (!evoConfigured()) return;
  const job = ++picJob;
  const seen = new Set();
  const missing = [];
  for (const c of peopleList()) {
    if (c.profilePicUrl || !c.remoteJid || seen.has(c.remoteJid)) continue;
    seen.add(c.remoteJid);
    missing.push(c.remoteJid);
  }
  for (const t of threads()) {
    if (t.pic || !t.jid || seen.has(t.jid)) continue;
    seen.add(t.jid);
    missing.push(t.jid);
  }
  for (let i = 0; i < missing.length && i < 40; i += 4) {
    if (job !== picJob) return;
    await Promise.all(missing.slice(i, i + 4).map((jid) => pullPortrait(jid)));
    if (job !== picJob) return;
    render();
  }
}
function applyContactToThread(t, c) {
  if (!t || !c) return t;
  if (c.pushName) t.name = c.pushName;
  if (c.profilePicUrl) t.pic = c.profilePicUrl;
  if (c.face) t.face = c.face;
  if (c.phone) t.phone = c.phone;
  if (c.pnJid) t.pnJid = c.pnJid;
  if (c.lid) t.lid = c.lid;
  t.jid = c.remoteJid || t.jid;
  return t;
}
async function ensureThreadPic(t) {
  if (!t || t.pic || !evoConfigured()) return;
  if (await pullPortrait(t.jid)) render();
}
function loadEvoConfig() {
  try {
    const raw = localStorage.glass_evo;
    if (!raw) return;
    const cfg = JSON.parse(raw);
    state.evo.url = cfg.url || "";
    state.evo.instance = cfg.instance || "";
    state.evo.key = cfg.key || "";
    state.evo.openai = cfg.openai || "";
  } catch {}
}
function loadAgent() {
  try {
    const raw = localStorage.glass_agent;
    if (raw) {
    const cfg = JSON.parse(raw);
    if (cfg.domain === "vet") {
    const rules = Array.isArray(cfg.rules) && cfg.rules.length ? cfg.rules : state.agent.rules;
    const ignore = Array.isArray(cfg.ignore) ? cfg.ignore : [];
    state.agent = { ...state.agent, ...cfg, rules, ignore };
    if (state.agent.name === "Vita" || state.agent.name === "Oda") state.agent.name = "Jairzinho";
    if (/Clínica Vita/.test(state.agent.greeting || "") || state.agent.greeting === "Oi, aqui é o Jairzinho, do Studio de Cássio. Como posso te ajudar hoje?") {
      state.agent.greeting = "Oi, aqui é o Jairzinho, do Studio de Cássio, na Bahia. Como posso te ajudar hoje?";
    }
    if (/Clínica Vita/.test(state.agent.instructions || "")) {
      state.agent.instructions = state.agent.instructions.replace(/a Clínica Vita/g, "o Studio de Cássio").replace(/Clínica Vita/g, "Studio de Cássio");
    }
    if (state.agent.role === "Atendente da clínica") state.agent.role = "Atendente do studio";
    }
    }
  } catch {}
  ensureAgentScopeRules();
}
function saveAgent() {
  try { localStorage.glass_agent = JSON.stringify(state.agent); } catch {}
}
function ensureAgentScopeRules() {
  const extra = [
    { title: "Escopo", body: "Atender só veterinária e nutrição animal do Studio de Cássio, na Bahia. Tutor novo entra; não existe lista branca de contato." },
    { title: "Fora do assunto", body: "Política, outro negócio, diagnóstico humano, pedido fora da clínica: recusar em uma frase e voltar ao pet. Sem lista rígida de tópicos." },
  ];
  const rules = state.agent.rules || (state.agent.rules = []);
  extra.forEach((r, i) => {
    if (rules.some((x) => x.title === r.title)) return;
    rules.splice(Math.min(1 + i, rules.length), 0, { on: true, ...r });
  });
  if (!Array.isArray(state.agent.ignore)) state.agent.ignore = [];
}
function ignoreKey(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s.includes("@")) return s.toLowerCase();
  const n = s.replace(/\D/g, "");
  return n;
}
function ignoreIndex(jid, extra = {}) {
  const keys = [jid, extra.pnJid, extra.lid, extra.remoteJid, extra.jid].map(ignoreKey).filter(Boolean);
  const digits = keys.map((k) => k.split("@")[0].replace(/\D/g, "")).filter(Boolean);
  return (state.agent.ignore || []).findIndex((row) => {
    const k = ignoreKey(row.jid);
    if (!k) return false;
    if (keys.includes(k)) return true;
    const d = k.split("@")[0].replace(/\D/g, "");
    return d && digits.includes(d);
  });
}
function isIgnoredJid(jid, extra = {}) {
  return ignoreIndex(jid, extra) >= 0;
}
function isGroupJid(jid) {
  return /@g\.us$/i.test(String(jid || ""));
}
function agentMuted(t) {
  if (!t) return false;
  if (isGroupJid(t.jid)) return true;
  return isIgnoredJid(t.jid, t);
}
function ignoreLabel(row) {
  return row.name || jidToPhone(row.jid) || row.jid;
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function isoDay(d = new Date()) {
  const x = d instanceof Date ? new Date(d) : parseISO(d);
  const y = x.getFullYear();
  const m = String(x.getMonth() + 1).padStart(2, "0");
  const da = String(x.getDate()).padStart(2, "0");
  return `${y}-${m}-${da}`;
}
function parseISO(iso) {
  const [y, m, da] = String(iso || "").split("-").map(Number);
  if (!y || !m || !da) return new Date();
  return new Date(y, m - 1, da);
}
function mondayOf(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
function weekMonday() {
  return addDays(mondayOf(new Date()), state.calWeek * 7);
}
function selectedDayISO() {
  return isoDay(addDays(weekMonday(), state.calDay));
}
function weekDays() {
  const start = weekMonday();
  const names = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
  return names.map((d, i) => {
    const date = addDays(start, i);
    const iso = isoDay(date);
    return { i, d, n: date.getDate(), iso, dots: state.events.filter((e) => e.day === iso).length };
  });
}
function fmtDate(iso) {
  return parseISO(iso).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}
function jumpToDay(iso) {
  const picked = parseISO(iso);
  state.calWeek = Math.round((mondayOf(picked) - mondayOf(new Date())) / (7 * 24 * 60 * 60 * 1000));
  state.calDay = (picked.getDay() + 6) % 7;
}
function loadPlan() {
  try {
    const raw = JSON.parse(localStorage.glass_plan || "null");
    if (Array.isArray(raw?.events)) state.events = raw.events;
  } catch {}
}
function savePlan() {
  try { localStorage.glass_plan = JSON.stringify({ events: state.events }); } catch {}
}
function asPick(row) {
  return {
    id: row.id || row.remoteJid || row.jid || "",
    jid: row.jid || row.remoteJid || "",
    name: row.name || row.pushName || "",
    face: row.face || "",
    pic: row.pic || row.profilePicUrl || "",
  };
}
function peopleHits(q = "", n = 8, opts = {}) {
  const ql = String(q || "").trim().toLowerCase();
  const seen = new Set();
  const out = [];
  const push = (row) => {
    const p = asPick(row);
    const keys = personKeys(row);
    if (!p.id || isGroupJid(p.jid) || keys.some((k) => seen.has(k))) return;
    if (opts.skipIgnored && isIgnoredJid(p.jid, p)) return;
    const blob = `${p.name} ${p.jid} ${jidToPhone(p.jid)} ${row.phone || ""}`.toLowerCase();
    if (ql && !blob.includes(ql)) return;
    keys.forEach((k) => seen.add(k));
    seen.add(p.id);
    out.push(p);
  };
  const fromContacts = opts.fromContacts ? [peopleList(), sortedThreads()] : [sortedThreads(), peopleList()];
  for (const src of fromContacts) {
    for (const row of src) {
      push(row);
      if (out.length >= n) return out;
    }
  }
  return out;
}
function peopleMenuHTML(kind, q) {
  const ignore = kind === "ignore";
  const hits = peopleHits(q, ignore ? 12 : 8, { fromContacts: ignore, skipIgnored: ignore });
  const hint = ignore ? (q.trim() ? "Contatos" : "Da lista de contatos") : (q.trim() ? "Resultados" : "Do topo do chat");
  return `<ul class="people-menu" role="listbox" aria-label="${hint}">
    ${hits.length ? hits.map((c) => `<li><button type="button" class="people-hit" data-act="link-contact" data-kind="${kind}" data-id="${esc(c.id)}" data-jid="${esc(c.jid)}" data-name="${esc(c.name)}" data-face="${esc(c.face)}" data-pic="${esc(c.pic)}">${evoPortrait({ face: c.face, profilePicUrl: c.pic, pushName: c.name }, 36)}<span><b>${esc(c.name)}</b><small>${esc(jidToPhone(c.jid) || "WhatsApp")}</small></span></button></li>`).join("") : `<li class="people-empty">Nenhum contato</li>`}
    ${ignore ? "" : `<li><button type="button" class="people-hit people-none" data-act="link-contact" data-kind="${kind}" data-id="">Sem contato</button></li>`}
  </ul>`;
}
function peopleComboHTML(kind) {
  const sel = state.link[kind];
  if (sel?.id) {
    return `<div class="people-combo" data-kind="${kind}">
      <button type="button" class="people-picked" data-act="people-clear" data-kind="${kind}">
        ${evoPortrait({ face: sel.face, profilePicUrl: sel.pic, pushName: sel.name }, 32)}
        <span><b>${esc(sel.name)}</b><small>Trocar contato</small></span>
      </button>
    </div>`;
  }
  return `<div class="people-combo" data-kind="${kind}">
    <div class="g-field people-field">
      <input name="peopleQ" data-kind="${kind}" data-act="people-open" placeholder=" " autocomplete="off" aria-label="${kind === "ignore" ? "Buscar contato" : "Contato"}" aria-autocomplete="list">
      <label>${kind === "ignore" ? "Buscar na lista de contatos" : "Contato"}</label>
    </div>
  </div>`;
}
function openPeopleMenu(kind, q = "") {
  const combo = document.querySelector(`.people-combo[data-kind="${kind}"]`);
  if (!combo) return;
  try {
    combo.classList.add("is-open");
    combo.querySelector(".people-menu")?.remove();
    combo.insertAdjacentHTML("beforeend", peopleMenuHTML(kind, q || ""));
  } catch (err) {
    console.error(err);
  }
}
function closePeopleMenus() {
  document.querySelectorAll(".people-combo").forEach((el) => el.classList.remove("is-open"));
  document.querySelectorAll(".people-menu").forEach((el) => el.remove());
}
function linkedFrom(kind) {
  const c = state.link[kind];
  if (!c?.id) return {};
  return { contact: c.name, contactId: c.id, jid: c.jid || "", face: c.face || "", pic: c.pic || "" };
}
function linkThread(t) {
  if (!t) return null;
  return { id: t.id, jid: t.jid || "", name: t.name || "", face: t.face || "", pic: t.pic || "" };
}
function addCalFromForm(form) {
  if (!form) return;
  const title = (form.title?.value || "").trim();
  const time = (form.time?.value || "").trim() || "09:00";
  const day = (form.date?.value || "").trim() || selectedDayISO();
  if (!title) return;
  const linked = linkedFrom("cal");
  const row = {
    day,
    t: time,
    title,
    sub: linked.contact || "",
    who: linked.contact || "",
    contact: linked.contact || "",
    chat: linked.contactId || "",
    jid: linked.jid || "",
    face: linked.face || "",
    pic: linked.pic || "",
  };
  const edit = state.events.find((e) => e.id === state.calEdit);
  if (edit) Object.assign(edit, row);
  else state.events.push({ id: uid(), done: false, ...row });
  jumpToDay(day);
  state.calForm = false;
  state.calEdit = null;
  delete state.link.cal;
  state.draft.calTitle = "";
  state.draft.calTime = "09:00";
  state.draft.calDate = "";
  savePlan();
  toast(edit ? "Horário atualizado." : "Horário marcado.");
  render();
}
function openCalForm(opts = {}) {
  state.calForm = true;
  state.calEdit = opts.id || null;
  state.draft.calTitle = opts.title || "";
  state.draft.calTime = opts.time || "09:00";
  state.draft.calDate = opts.day || selectedDayISO();
  if (opts.link === null) delete state.link.cal;
  else if (opts.link) state.link.cal = opts.link;
  if (opts.day) jumpToDay(opts.day);
  state.wa.menu = false;
}
function calFormHTML() {
  const edit = state.events.find((e) => e.id === state.calEdit);
  const iso = edit?.day || state.draft.calDate || selectedDayISO();
  return `<form class="cal-add" data-act="add-cal">
    <div class="g-field" data-filled="true"><input type="date" name="date" placeholder=" " value="${esc(iso)}" required><label>Data</label></div>
    <div class="g-field" data-filled="true"><input name="time" type="time" placeholder=" " value="${esc(state.draft.calTime || edit?.t || "09:00")}" required><label>Horário</label></div>
    <div class="g-field"><input name="title" placeholder=" " value="${esc(state.draft.calTitle || edit?.title || "")}" required><label>O que é</label></div>
    ${peopleComboHTML("cal")}
    <div class="cal-add-acts">${btn(edit ? "Salvar" : "Marcar", "g-primary g-sm", 'data-act="add-cal"')}${edit ? btn("Excluir", "g-quiet g-sm", 'data-act="cal-del"') : ""}${btn("Cancelar", "g-quiet g-sm", 'data-act="cal-new"')}</div>
  </form>`;
}
function dayEvents(iso = selectedDayISO()) {
  return state.events.filter((e) => e.day === iso).sort((a, b) => String(a.t).localeCompare(String(b.t)));
}
function eventsForThread(t) {
  if (!t) return [];
  const keys = [t.id, t.jid, t.pnJid].filter(Boolean).map((s) => String(s).toLowerCase());
  const digits = keys.map((k) => k.split("@")[0].replace(/\D/g, "")).filter((d) => d.length >= 8);
  return state.events.filter((e) => {
    const ek = [e.chat, e.jid, e.contactId].filter(Boolean).map((s) => String(s).toLowerCase());
    if (ek.some((k) => keys.includes(k))) return true;
    const ed = ek.map((k) => k.split("@")[0].replace(/\D/g, "")).filter(Boolean);
    return ed.some((d) => digits.includes(d));
  }).sort((a, b) => `${a.day}${a.t}`.localeCompare(`${b.day}${b.t}`));
}
function nextEventForThread(t) {
  const all = eventsForThread(t);
  if (!all.length) return null;
  const today = isoDay();
  return all.find((e) => e.day >= today) || all[all.length - 1];
}
function saveEvoConfig() {
  try {
    localStorage.glass_evo = JSON.stringify({
      url: state.evo.url,
      instance: state.evo.instance,
      key: state.evo.key,
      openai: state.evo.openai,
    });
  } catch {}
}
function evoConfigured() {
  return !!(state.evo.url && state.evo.instance && state.evo.key);
}
function telKeys(d) {
  if (!d || d.length < 10) return [];
  const keys = new Set([`tel:${d}`]);
  const withCc = d.startsWith("55") ? d : `55${d}`;
  const noCc = withCc.startsWith("55") && withCc.length >= 12 ? withCc.slice(2) : d;
  keys.add(`tel:${withCc}`);
  keys.add(`tel:${noCc}`);
  if (withCc.length === 13) {
    const eight = withCc.slice(0, 4) + withCc.slice(5);
    keys.add(`tel:${eight}`);
    keys.add(`tel:${eight.slice(2)}`);
  }
  if (withCc.length === 12) {
    const nine = withCc.slice(0, 4) + "9" + withCc.slice(4);
    keys.add(`tel:${nine}`);
    keys.add(`tel:${nine.slice(2)}`);
  }
  return [...keys];
}
function namePhoneKey(row) {
  const name = String(row?.pushName || row?.name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  let d = String(row?.phone || "").replace(/\D/g, "");
  if (d.length < 10) d = jidDigits(row?.pnJid || "");
  if (!name || name.length < 4 || d.length < 10) return "";
  const withCc = d.startsWith("55") ? d : `55${d}`;
  const compact = withCc.length === 13 ? withCc.slice(0, 4) + withCc.slice(5) : withCc;
  return `np:${name}|${compact}`;
}
function personKeys(row) {
  const keys = [];
  for (const raw of [row?.remoteJid, row?.jid, row?.pnJid, row?.lid, row?.id]) {
    const s = String(raw || "").trim().toLowerCase();
    if (!s || isGroupJid(s)) continue;
    keys.push(s);
    if (!/@lid$/i.test(s)) keys.push(...telKeys(jidDigits(s)));
  }
  keys.push(...telKeys(String(row?.phone || "").replace(/\D/g, "")));
  const np = namePhoneKey(row);
  if (np) keys.push(np);
  return keys;
}
function foldName(row) {
  const name = String(row?.pushName || row?.name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  if (name.replace(/[^a-z]/g, "").length < 4) return "";
  return name;
}
function compactPhone(row) {
  let d = String(row?.phone || "").replace(/\D/g, "");
  if (d.length < 10) {
    const jid = String(row?.pnJid || row?.remoteJid || row?.jid || "");
    if (jid && !/@lid$/i.test(jid) && !isGroupJid(jid)) d = jidDigits(jid);
  }
  if (d.length < 10) return "";
  const withCc = d.startsWith("55") ? d : `55${d}`;
  return withCc.length === 13 ? withCc.slice(0, 4) + withCc.slice(5) : withCc;
}
function picKey(row) {
  const p = String(row?.profilePicUrl || row?.pic || "").trim();
  if (p.length < 24) return "";
  return p.split("?")[0];
}
function shouldFold(a, b) {
  const picA = picKey(a);
  const picB = picKey(b);
  if (picA && picB && picA === picB) return true;
  const na = foldName(a);
  const nb = foldName(b);
  if (!na || na !== nb) return false;
  const ta = compactPhone(a);
  const tb = compactPhone(b);
  return !ta || !tb || ta === tb;
}
function foldPairs(list, merge) {
  const out = list.slice();
  const parent = out.map((_, i) => i);
  const find = (i) => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  const unite = (i, j) => {
    i = find(i);
    j = find(j);
    if (i !== j) parent[j] = i;
  };
  const byPic = new Map();
  const byName = new Map();
  for (let i = 0; i < out.length; i++) {
    const pic = picKey(out[i]);
    if (pic) {
      if (byPic.has(pic)) unite(i, byPic.get(pic));
      else byPic.set(pic, i);
    }
    const name = foldName(out[i]);
    if (name) {
      if (!byName.has(name)) byName.set(name, []);
      byName.get(name).push(i);
    }
  }
  for (const idxs of byName.values()) {
    if (idxs.length < 2) continue;
    const known = [];
    const empty = [];
    for (const i of idxs) {
      if (compactPhone(out[i])) known.push(i);
      else empty.push(i);
    }
    const buckets = new Map();
    for (const i of known) {
      const p = compactPhone(out[i]);
      if (!buckets.has(p)) buckets.set(p, []);
      buckets.get(p).push(i);
    }
    for (const group of buckets.values()) {
      for (let n = 1; n < group.length; n++) unite(group[0], group[n]);
    }
    if (buckets.size === 1) {
      const root = known[0];
      for (const i of empty) unite(root, i);
    } else if (buckets.size === 0 && empty.length) {
      for (let n = 1; n < empty.length; n++) unite(empty[0], empty[n]);
    }
  }
  const groups = new Map();
  for (let i = 0; i < out.length; i++) {
    const r = find(i);
    groups.set(r, groups.has(r) ? merge(groups.get(r), out[i]) : out[i]);
  }
  return [...groups.values()];
}
function nicerName(a, b) {
  const score = (n) => {
    const s = String(n || "").trim();
    if (!s) return 0;
    if (/^[-.=_\s]+$/.test(s)) return 1;
    if (/^\+?\d[\d\s.-]*$/.test(s)) return 2;
    return 10 + s.replace(/[^A-Za-zÀ-ÿ]/g, "").length;
  };
  return score(a) >= score(b) ? (a || b || "") : (b || a || "");
}
function mergePersonRecord(a, b) {
  const aPn = /@s\.whatsapp\.net$/i.test(String(a.remoteJid || a.jid || ""));
  const bPn = /@s\.whatsapp\.net$/i.test(String(b.remoteJid || b.jid || ""));
  const keep = bPn && !aPn ? b : a;
  const drop = keep === a ? b : a;
  const remoteJid = keep.remoteJid || keep.jid || drop.remoteJid || drop.jid;
  const newer = (keep.at || keep.updatedAt || 0) >= (drop.at || drop.updatedAt || 0);
  return {
    ...drop,
    ...keep,
    remoteJid,
    jid: keep.jid || remoteJid,
    id: keep.id || drop.id,
    pushName: nicerName(keep.pushName, drop.pushName),
    name: nicerName(keep.name, drop.name),
    profilePicUrl: keep.profilePicUrl || drop.profilePicUrl || "",
    pic: keep.pic || drop.pic || keep.profilePicUrl || drop.profilePicUrl || "",
    face: keep.face || drop.face || "",
    phone: keep.phone || drop.phone || "",
    pnJid: keep.pnJid || drop.pnJid || (/@s\.whatsapp\.net$/i.test(remoteJid) ? remoteJid : ""),
    lid: keep.lid || drop.lid || (/@lid$/i.test(String(drop.remoteJid || drop.jid || "")) ? (drop.remoteJid || drop.jid) : ""),
    isMyContact: !!(keep.isMyContact || drop.isMyContact),
    unreadCount: Math.max(Number(keep.unreadCount) || 0, Number(drop.unreadCount) || 0),
    at: Math.max(keep.at || 0, drop.at || 0),
    msgs: (keep.msgs?.length || 0) >= (drop.msgs?.length || 0) ? (keep.msgs || drop.msgs) : drop.msgs,
    preview: newer ? (keep.preview || drop.preview) : (drop.preview || keep.preview),
  };
}
function uniquePeople(list) {
  const out = [];
  const idx = new Map();
  for (const row of list || []) {
    const keys = personKeys(row);
    let found = -1;
    for (const k of keys) {
      if (idx.has(k)) { found = idx.get(k); break; }
    }
    if (found < 0) {
      out.push(row);
      found = out.length - 1;
    } else {
      out[found] = mergePersonRecord(out[found], row);
    }
    for (const k of personKeys(out[found])) idx.set(k, found);
  }
  return foldPairs(out, mergePersonRecord);
}
function peopleList() {
  return (state.evo.contacts || [])
    .filter((c) => !c.isGroup)
    .sort((a, b) => {
      const an = (a.pushName || "").trim();
      const bn = (b.pushName || "").trim();
      if (!an && bn) return 1;
      if (an && !bn) return -1;
      return (an || a.phone || "").localeCompare(bn || b.phone || "", "pt-BR", { sensitivity: "base" });
    });
}
function samePerson(a, b) {
  if (!a || !b) return false;
  const other = new Set(personKeys(b));
  return personKeys(a).some((k) => other.has(k));
}
function findPerson(jid) {
  return peopleList().find((c) => samePerson(c, { remoteJid: jid, jid, pnJid: jid, lid: jid }));
}
function threads() {
  return evoConfigured() ? (state.evo.threads || []) : WA;
}
function sortedThreads() {
  const list = threads();
  return list.some((t) => t.at)
    ? [...list].sort((a, b) => (b.at || 0) - (a.at || 0))
    : list;
}
const CHAT_PAGE = 15;
function queryPage(fallback) {
  const n = parseInt(new URLSearchParams(path().split("?")[1] || "").get("p") || String(fallback || 1), 10);
  return Math.max(1, Number.isFinite(n) ? n : 1);
}
function chatListPage() {
  const base = path().split("?")[0];
  if (base === "/chat" || base === "/whatsapp" || base === "/inbox") return queryPage(state.wa.listPage);
  return Math.max(1, state.wa.listPage || 1);
}
function contactsListPage() {
  if (path().split("?")[0].startsWith("/contacts")) return queryPage(state.peoplePage);
  return Math.max(1, state.peoplePage || 1);
}
function chatListHref(page) {
  return page > 1 ? `/chat?p=${page}` : "/chat";
}
function pagedThreads() {
  const all = sortedThreads();
  const total = all.length;
  const pages = Math.max(1, Math.ceil(total / CHAT_PAGE) || 1);
  const page = Math.min(chatListPage(), pages);
  const start = (page - 1) * CHAT_PAGE;
  return { all, slice: all.slice(start, start + CHAT_PAGE), page, pages, total, start };
}
function findThread(id) {
  return threads().find((t) => t.id === id || t.jid === id);
}
function whenLabel(at) {
  if (!at) return "";
  const d = new Date(at);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  const diff = now - d;
  if (diff < 45 * 1000) return "agora";
  if (diff < 60 * 60 * 1000) return `${Math.max(1, Math.floor(diff / 60000))} min`;
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  }
  const yest = new Date(now);
  yest.setDate(yest.getDate() - 1);
  if (d.toDateString() === yest.toDateString()) return "ontem";
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
function chatFromEvo(row, prev) {
  const contact = peopleList().find((c) => samePerson(c, row) || c.remoteJid === row.remoteJid);
  const phone = row.phone || contact?.phone || jidToPhone(row.pnJid || row.remoteJid);
  const name = row.pushName || contact?.pushName || phone || "Contato";
  const previewRaw = (row.preview || "").trim();
  const preview = previewRaw
    ? (row.fromMe ? `Você: ${previewRaw}` : previewRaw)
    : (prev?.preview || "Conversa");
  return {
    id: prev?.id || jidDigits(row.pnJid || row.remoteJid) || contactSlug({ pushName: name, remoteJid: row.remoteJid }),
    jid: row.remoteJid,
    name,
    face: prev?.face || contact?.face || "",
    pic: row.profilePicUrl || contact?.profilePicUrl || prev?.pic || "",
    phone,
    pnJid: row.pnJid || contact?.pnJid || prev?.pnJid || "",
    lid: row.lid || contact?.lid || prev?.lid || "",
    status: prev?.status || "agente",
    unreadCount: Number(row.unreadCount) || 0,
    unread: (Number(row.unreadCount) || 0) > 0,
    when: whenLabel(row.updatedAt),
    at: row.updatedAt || 0,
    preview,
    msgs: prev?.msgs || [],
  };
}
async function fetchEvolutionChats(quiet = true) {
  if (!evoConfigured()) {
    state.evo.threads = [];
    state.evo.chatsError = "";
    return;
  }
  state.evo.chatsLoading = true;
  state.evo.chatsError = "";
  render();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    const res = await fetch("/api/chats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.evo.url,
        instance: state.evo.instance,
        key: state.evo.key,
      }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Evolution ${res.status}`);
    const prevList = state.evo.threads || [];
    const rows = Array.isArray(data.chats) ? data.chats : [];
    state.evo.threads = uniquePeople(rows.map((row) => {
      const prev = prevList.find((t) => t.jid === row.remoteJid || samePerson(t, row));
      return chatFromEvo(row, prev);
    }));
    for (const t of state.evo.threads) {
      const c = peopleList().find((x) => samePerson(x, t) || x.remoteJid === t.jid);
      if (c && t.phone && !c.phone) c.phone = t.phone;
      if (c && c.phone && !t.phone) t.phone = c.phone;
      if (c && c.pnJid) t.pnJid = t.pnJid || c.pnJid;
    }
    fillMissingPortraits();
  } catch (err) {
    state.evo.chatsError = err.name === "AbortError"
      ? "As conversas não chegaram a tempo."
      : (err.message || "Não deu para buscar as conversas.");
    if (!quiet) toast(state.evo.chatsError, "bad");
  } finally {
    clearTimeout(timer);
    state.evo.chatsLoading = false;
    render();
  }
}
async function fetchThreadMessages(t) {
  if (!t || !evoConfigured() || t.msgsLoading) return;
  t.msgsLoading = true;
  render();
  try {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.evo.url,
        instance: state.evo.instance,
        key: state.evo.key,
        remoteJid: t.jid,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Evolution ${res.status}`);
    const prevMedia = new Map((t.msgs || []).filter((m) => m.id && m.mediaSrc).map((m) => [m.id, m]));
    t.msgs = (data.messages || []).map((m) => {
      const old = prevMedia.get(m.id);
      return {
        id: m.id,
        who: m.fromMe ? "me" : "them",
        t: m.t || m.caption || "",
        kind: m.kind || "text",
        caption: m.caption || "",
        thumb: m.thumb || "",
        transcript: old?.transcript || m.transcript || "",
        seconds: m.seconds || 0,
        key: m.key,
        mediaSrc: old?.mediaSrc || "",
      };
    });
    const last = t.msgs[t.msgs.length - 1];
    if (last) t.preview = (last.who === "me" ? "Você: " : "") + (last.t || last.kind || "");
  } catch {
    /* keep what we have */
  } finally {
    t.msgsLoading = false;
    render();
  }
}
async function loadMsgMedia(msg, { quiet } = {}) {
  if (!msg?.key?.id || msg.mediaSrc) return !!msg.mediaSrc;
  if (msg.mediaLoading || !evoConfigured()) return false;
  msg.mediaLoading = true;
  render();
  try {
    const res = await fetch("/api/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.evo.url,
        instance: state.evo.instance,
        key: state.evo.key,
        message: { key: msg.key },
        convertToMp4: msg.kind === "video",
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Mídia indisponível");
    msg.mediaSrc = `data:${data.mimetype || "application/octet-stream"};base64,${data.base64}`;
    if (data.caption && !msg.t) msg.t = data.caption;
    return true;
  } catch (err) {
    if (!quiet) toast(err.message || "Não deu para abrir a mídia.", "bad");
    return false;
  } finally {
    msg.mediaLoading = false;
    render();
    if (msg.wantPlay && msg.mediaSrc) {
      msg.wantPlay = false;
      requestAnimationFrame(() => toggleAudioEl(msg.id, true));
    }
  }
}
const whisper = { pipe: null, loading: null };

function setTranscriptLabel(id, text) {
  const btn = document.querySelector(`[data-act="wa-transcribe"][data-id="${CSS.escape(String(id))}"]`);
  if (btn) btn.textContent = text;
}
function mixDown(buffer) {
  const n = buffer.length;
  const out = new Float32Array(n);
  const chs = buffer.numberOfChannels;
  for (let c = 0; c < chs; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < n; i++) out[i] += data[i] / chs;
  }
  return out;
}
function resampleMono(input, fromRate, toRate) {
  if (fromRate === toRate) return input;
  const n = Math.max(1, Math.round(input.length * toRate / fromRate));
  const out = new Float32Array(n);
  const ratio = fromRate / toRate;
  for (let i = 0; i < n; i++) {
    const x = i * ratio;
    const i0 = Math.floor(x);
    const i1 = Math.min(input.length - 1, i0 + 1);
    const f = x - i0;
    out[i] = input[i0] * (1 - f) + input[i1] * f;
  }
  return out;
}
async function decodeTo16k(dataUrl) {
  const buf = await (await fetch(dataUrl)).arrayBuffer();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  try {
    const audio = await ctx.decodeAudioData(buf.slice(0));
    const mono = audio.numberOfChannels > 1 ? mixDown(audio) : audio.getChannelData(0);
    return resampleMono(mono, audio.sampleRate, 16000);
  } catch {
    throw new Error("Este navegador não leu o áudio do WhatsApp.");
  } finally {
    if (ctx.close) ctx.close().catch(() => {});
  }
}
async function getWhisper(onProgress) {
  if (whisper.pipe) return whisper.pipe;
  if (whisper.loading) return whisper.loading;
  whisper.loading = (async () => {
    onProgress?.("Baixando Whisper…");
    const { pipeline, env } = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1");
    env.allowLocalModels = false;
    env.useBrowserCache = true;
    const pipe = await pipeline("automatic-speech-recognition", "onnx-community/whisper-tiny", {
      dtype: "q8",
      progress_callback: (info) => {
        if (!info || info.status !== "progress") return;
        const raw = Number(info.progress || 0);
        const pct = Math.max(0, Math.min(100, raw <= 1 ? Math.round(raw * 100) : Math.round(raw)));
        if (pct) onProgress?.(`Baixando Whisper… ${pct}%`);
      },
    });
    whisper.pipe = pipe;
    return pipe;
  })();
  try {
    return await whisper.loading;
  } finally {
    whisper.loading = null;
  }
}
async function transcribeMsg(msg) {
  if (!msg?.key?.id || msg.transcriptLoading) return;
  if (state.evo.openai) {
    await transcribeMsgCloud(msg);
    return;
  }
  await transcribeMsgLocal(msg);
}
async function transcribeMsgCloud(msg) {
  if (!evoConfigured()) {
    toast("Conecte a Evolution em Ajustes.", "bad");
    go("/settings");
    return;
  }
  msg.transcriptLoading = true;
  msg.transcriptStatus = "Transcrevendo no Groq…";
  render();
  try {
    const res = await fetch("/api/transcribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.evo.url,
        instance: state.evo.instance,
        key: state.evo.key,
        openai: state.evo.openai,
        message: { key: msg.key },
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Falha na transcrição");
    const text = String(data.text || "").trim();
    if (!text) throw new Error("A transcrição veio vazia.");
    msg.transcript = text;
    toast("Áudio transcrito no Groq.");
  } catch (err) {
    toast(err.message || "Não deu para transcrever.", "bad");
  } finally {
    msg.transcriptLoading = false;
    msg.transcriptStatus = "";
    render();
  }
}
async function transcribeMsgLocal(msg) {
  msg.transcriptLoading = true;
  msg.transcriptStatus = "Preparando áudio…";
  render();
  const mark = (s) => {
    msg.transcriptStatus = s;
    setTranscriptLabel(msg.id, s);
  };
  try {
    if (!msg.mediaSrc) {
      const ok = await loadMsgMedia(msg, { quiet: true });
      if (!ok || !msg.mediaSrc) throw new Error("Não deu para baixar o áudio.");
    }
    mark("Lendo o áudio…");
    const pcm = await decodeTo16k(msg.mediaSrc);
    const pipe = await getWhisper(mark);
    mark("Transcrevendo…");
    const out = await pipe(pcm, { language: "portuguese", task: "transcribe" });
    const text = String(typeof out === "string" ? out : out?.text || "").trim();
    if (!text) throw new Error("O Whisper não entendeu o áudio.");
    msg.transcript = text;
    toast("Áudio transcrito neste aparelho.");
  } catch (err) {
    toast(err.message || "Não deu para transcrever.", "bad");
  } finally {
    msg.transcriptLoading = false;
    msg.transcriptStatus = "";
    render();
  }
}
function fmtDur(s) {
  const n = Math.max(0, Math.round(Number(s) || 0));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}
function waveBars(id) {
  let h = 2166136261;
  for (const c of String(id || "a")) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const bits = [];
  for (let i = 0; i < 24; i++) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    bits.push(`<i style="--h:${22 + (Math.abs(h) % 78)}%"></i>`);
  }
  return bits.join("");
}
function thumbSrc(m) {
  return m.thumb ? `data:image/jpeg;base64,${m.thumb}` : "";
}
function toggleAudioEl(id, forcePlay) {
  const el = document.querySelector(`audio[data-aid="${CSS.escape(String(id))}"]`);
  if (!el) return;
  document.querySelectorAll("audio.bubble-audio-src").forEach((a) => {
    if (a !== el) a.pause();
  });
  if (forcePlay || el.paused) el.play().catch(() => toast("Não deu para tocar o áudio.", "bad"));
  else el.pause();
}
function findOpenMsg(id) {
  const t = findThread(decodeURIComponent(chatThreadId() || state.wa.chat || ""));
  return t?.msgs?.find((m) => m.id === id);
}
function bubbleInner(m) {
  const bits = [];
  const poster = thumbSrc(m);
  if (m.kind === "image" || m.kind === "sticker") {
    const src = m.mediaSrc || poster;
    const kind = m.kind === "sticker" ? "sticker" : "image";
    if (src) {
      bits.push(`<button type="button" class="bubble-shot" data-kind="${kind}" data-act="wa-media" data-id="${esc(m.id)}"><img alt="" src="${esc(src)}">${m.mediaSrc ? "" : `<span class="bubble-shot-hint">${m.mediaLoading ? "Abrindo…" : "Abrir"}</span>`}</button>`);
    } else {
      bits.push(`<button type="button" class="bubble-shot bubble-shot-empty" data-kind="${kind}" data-act="wa-media" data-id="${esc(m.id)}"><span>${m.mediaLoading ? "Abrindo foto…" : kind === "sticker" ? "Figurinha" : "Foto"}</span></button>`);
    }
  }
  if (m.kind === "audio") {
    bits.push(`<div class="bubble-voice">
      <button type="button" class="bubble-voice-play" data-act="wa-audio-toggle" data-id="${esc(m.id)}" aria-label="${m.mediaLoading ? "Carregando áudio" : "Tocar áudio"}">${ico("play", "g-i bubble-voice-ico")}</button>
      <span class="bubble-voice-wave" aria-hidden="true">${waveBars(m.id)}</span>
      <b class="bubble-voice-time">${fmtDur(m.seconds)}</b>
      ${m.mediaSrc ? `<audio class="bubble-audio-src" data-aid="${esc(m.id)}" preload="metadata" src="${esc(m.mediaSrc)}"></audio>` : ""}
    </div>`);
    bits.push(`<button type="button" class="bubble-tr" data-act="wa-transcribe" data-id="${esc(m.id)}">${m.transcriptLoading ? esc(m.transcriptStatus || "Transcrevendo…") : "Transcrever"}</button>`);
    if (m.transcript) bits.push(`<p class="bubble-transcript">${esc(m.transcript)}</p>`);
  }
  if (m.kind === "video") {
    if (m.mediaSrc) {
      bits.push(`<video class="bubble-video" controls playsinline poster="${esc(poster)}" src="${esc(m.mediaSrc)}"></video>`);
    } else if (poster) {
      bits.push(`<button type="button" class="bubble-shot" data-kind="video" data-act="wa-media" data-id="${esc(m.id)}"><img alt="" src="${esc(poster)}"><span class="bubble-shot-play" aria-hidden="true">${ico("play", "g-i")}</span>${m.seconds ? `<span class="bubble-shot-time">${fmtDur(m.seconds)}</span>` : ""}<span class="bubble-shot-hint">${m.mediaLoading ? "Abrindo…" : "Vídeo"}</span></button>`);
    } else {
      bits.push(`<button type="button" class="bubble-shot bubble-shot-empty" data-kind="video" data-act="wa-media" data-id="${esc(m.id)}"><span class="bubble-shot-play" aria-hidden="true">${ico("play", "g-i")}</span><span>${m.mediaLoading ? "Abrindo vídeo…" : "Vídeo"}</span>${m.seconds ? `<b>${fmtDur(m.seconds)}</b>` : ""}</button>`);
    }
  }
  const text = (m.t || m.caption || "").trim();
  if (text) bits.push(`<p>${esc(text)}</p>`);
  if (!bits.length) bits.push(`<p>${esc(m.kind === "document" ? "Documento" : m.t || "")}</p>`);
  return bits.join("");
}
function saveEvoForm(form) {
  if (!form || state.evo.loading) return;
  state.evo.url = (form.url?.value || "").trim();
  state.evo.instance = (form.instance?.value || "").trim();
  state.evo.key = (form.key?.value || "").trim();
  if (form.openai) state.evo.openai = (form.openai.value || "").trim();
  saveEvoConfig();
  if (!evoConfigured()) {
    state.evo.live = false;
    state.evo.error = "Preencha URL, instância e API key.";
    toast(state.evo.error, "bad");
    render();
    return;
  }
  fetchEvolutionContacts();
  fetchEvolutionChats(true);
}
async function fetchEvolutionContacts() {
  if (!evoConfigured()) {
    state.evo.live = false;
    state.evo.error = "";
    state.evo.via = "";
    state.evo.connection = "";
    return;
  }
  state.evo.loading = true;
  state.evo.error = "";
  render();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: state.evo.url,
        instance: state.evo.instance,
        key: state.evo.key,
      }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 404 && !data.error) {
        throw new Error("O proxy da Evolution não está no ar. Rode npm start ou publique no Vercel.");
      }
      const extra = data.detail ? ` (${data.detail})` : "";
      throw new Error((data.error || `Evolution ${res.status}`) + extra);
    }
    const rows = Array.isArray(data.contacts) ? data.contacts : [];
    state.evo.contacts = uniquePeople(rows.map((row, i) => normalizeEvoContact(row, i)));
    state.evo.live = true;
    state.evo.via = data.via || "findContacts";
    state.evo.connection = data.connection || "";
    const n = state.evo.contacts.length;
    for (const c of state.evo.contacts) {
      const thread = threads().find((x) => x.jid === c.remoteJid);
      if (thread) applyContactToThread(thread, c);
    }
    toast(n ? `${n} contatos ao vivo.` : "Evolution conectada, sem contatos ainda.", "ok");
    fillMissingPortraits();
  } catch (err) {
    state.evo.live = false;
    state.evo.error = err.name === "AbortError"
      ? "A Evolution não respondeu a tempo. Confira a URL e se o servidor está público."
      : (err.message || "Não deu para buscar na Evolution.");
    toast(state.evo.error, "bad");
  } finally {
    clearTimeout(timer);
    state.evo.loading = false;
    render();
  }
}

function ico(k, cls = "g-i") {
  return `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path pathLength="1" d="${I[k]}"></path></svg>`;
}
function face(id, s) {
  const src = id === "vinicius" ? "img/people/vinicius.png" : `img/people/${id}.jpg`;
  const pos = id === "vinicius" ? "object-position:50% 18%;" : "object-position:50% 22%;";
  return `<img class="face" alt="" src="${src}" style="width:${s}px;height:${s}px;font-size:${(s * 0.36).toFixed(2)}px;${pos}">`;
}
function money(n) {
  const pretty = n.toLocaleString("pt-BR");
  let html = `<span class="cur">R$</span>`;
  let idx = 0;
  for (const ch of pretty) {
    if (ch === "." || ch === ",") { html += `<span>${ch}</span>`; continue; }
    html += `<span class="g-digit"><i style="--v:${ch}; --n:${idx++}">${"0123456789".split("").map((d) => `<b>${d}</b>`).join("")}</i></span>`;
  }
  return `<span class="money"><span class="g-sr">R$ ${pretty}</span><span aria-hidden="true" class="g-digits">${html}</span></span>`;
}
function reais(n) {
  return `R$ ${n.toLocaleString("pt-BR")}`;
}
function btn(label, kind = "g-quiet g-sm", extra = "") {
  return `<button type="button" class="g-btn ${kind}" ${extra}><span class="g-btn-clip"></span><span class="g-btn-label">${label}</span></button>`;
}
function sky(on) {
  return `<button type="button" role="switch" aria-checked="${on}" aria-label="Modo escuro" class="g-x g-sky" data-act="theme">
    <span class="g-sky-in">${[0,1,2,3,4].map((n) => `<i class="g-star" style="--n:${n}"></i>`).join("")}<i class="g-puff"></i><i class="g-puff"></i></span>
    <span class="g-orb"><i></i></span></button>`;
}
function greet() {
  const h = new Date().getHours();
  return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
}
function todayLabel() {
  return new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}
function path() {
  const h = (location.hash || "#/").replace(/^#/, "") || "/";
  return h.startsWith("/") ? h : "/" + h;
}
function go(p) {
  location.hash = p.startsWith("/") ? p : "/" + p;
}
function isChat(p) {
  return p.startsWith("/chat") || p.startsWith("/whatsapp") || p.startsWith("/inbox");
}
function chatThreadId() {
  const m = path().match(/^\/chat\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}
function waUptime() {
  const m = Math.max(1, Math.floor((Date.now() - state.wa.started) / 60000));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h < 1) return `${r} min`;
  return `${h} h ${r} min`;
}

function navItems() {
  return [
    ["/", "today", "Hoje"],
    ["/chat", "inbox", "Chat", unreadTotal() ? String(unreadTotal() > 99 ? "99+" : unreadTotal()) : ""],
    ["/agente", "agent", "Agente"],
    ["/calendar", "cal", "Agenda"],
    "Studio",
    ["/contacts", "contacts", "Contatos", peopleList().length ? String(peopleList().length) : ""],
    ["/reports", "reports", "Relatórios"],
    ["/settings", "settings", "Ajustes"],
  ];
}

function side(cur) {
  const items = navItems().map((it) => {
    if (typeof it === "string") return `<span class="side-group">${it}</span>`;
    const [href, icon, label, tick] = it;
    const on = href === "/chat" ? isChat(cur) : cur === href || (href !== "/" && cur.startsWith(href));
    return `<a data-on="${on}" ${on ? 'aria-current="page"' : ""} href="#${href}">${ico(icon)}<span class="g-grow">${label}</span>${tick ? `<small class="g-tick">${tick}</small>` : ""}</a>`;
  }).join("");
  return `<aside class="glass glass-light g-side side" aria-label="Studio de Cássio">
    <div class="g-side-top"><b class="brand"><i aria-hidden="true"></i>Studio de Cássio</b></div>
    <nav class="g-side-nav"><span aria-hidden="true" class="g-slide g-slide-v" data-dir="on"></span>${items}</nav>
    <div class="g-side-foot side-foot">
      <button type="button" class="side-me">${face("vinicius", 38)}<b>Vinícius</b></button>
      ${sky(document.documentElement.dataset.theme !== "light")}
    </div>
  </aside>`;
}

function phone(cur) {
  const tabs = [
    ["/", "today", "Hoje"],
    ["/chat", "inbox", "Chat"],
    ["/calendar", "cal", "Agenda"],
  ];
  return `<nav class="glass g-tabs phone-bar" aria-label="Páginas">
    <span aria-hidden="true" class="g-slide" data-dir="on"></span>
    ${tabs.map(([href, icon, label]) => {
      const on = href === "/chat" ? isChat(cur) : cur === href;
      return `<a data-on="${on}" ${on ? 'aria-current="page"' : ""} href="#${href}"><span class="g-tab-icon">${ico(icon)}${icon === "inbox" ? '<i class="bar-dot"></i>' : ""}</span>${label}</a>`;
    }).join("")}
    <button type="button" data-on="${state.more}" data-act="more"><span class="g-tab-icon">${ico("more")}</span>Mais</button>
  </nav>`;
}

function tools() {
  return "";
}

function pageToday() {
  const waiting = threads().filter((t) => t.status === "humano" || t.unread);
  const today = isoDay();
  const ev = dayEvents(today);
  const rulesOn = (state.agent.rules || []).filter((r) => r.on).length;
  return `<header class="head home-head">
    <h1>${greet()}, Vinícius</h1>
    ${face("vinicius", 44)}
  </header>
  <div class="grid">
    <section class="glass glass-light g-card day">
      <header class="g-card-top"><h3>Agenda de hoje</h3><a class="more" href="#/calendar">${todayLabel()}${ico("chev")}</a></header>
      ${ev.length ? `<ol>
        ${ev.map((row) => `<li data-done="${!!row.done}" data-next="${!row.done}">
          <time>${esc(row.t)}</time>
          <button type="button" class="day-main" data-act="cal-edit" data-id="${esc(row.id)}">${evoPortrait({ face: row.face, profilePicUrl: row.pic, pushName: row.contact || row.title }, 52)}<span><b>${esc(row.title)}</b><small>${esc(row.contact || row.sub || "")}</small></span></button>
          <button type="button" class="tick" aria-pressed="${!!row.done}" aria-label="${esc(row.title)}: feito" data-act="tick" data-id="${esc(row.id)}">${ico("check")}</button>
        </li>`).join("")}
      </ol>` : `<p class="empty">Nada marcado hoje.</p>`}
    </section>
    <section class="glass glass-light g-card quiet">
      <header class="g-card-top"><h3>Conversas</h3><a class="more" href="#/chat">Abrir o chat${ico("chev")}</a></header>
      ${waiting.length ? `<ul>
        ${waiting.map((t) => `<li>
          <button type="button" class="quiet-who" data-act="write" data-id="${t.id}">${evoPortrait({ face: t.face, profilePicUrl: t.pic, pushName: t.name }, 44)}<span><b>${esc(t.name)}</b><small>${esc(t.preview)}</small></span></button>
          <small class="quiet-when">${esc(t.when)}</small>
          ${btn(t.status === "humano" ? "Assumir" : "Abrir", "g-quiet g-sm on-well", `data-act="write" data-id="${t.id}"`)}
        </li>`).join("")}
      </ul>` : `<p class="empty">Nenhuma conversa pedindo você.</p>`}
    </section>
    <section class="glass glass-light g-card home-agent">
      <header class="g-card-top"><h3>Agente no chat</h3><a class="more" href="#/agente">Configurar${ico("chev")}</a></header>
      <div class="g-line" style="padding-top:0">
        <span><b>${state.agent.on ? esc(state.agent.name) + " ligado" : "Agente pausado"}</b><small>${esc(state.agent.role)} · ${AGENT_TONES[state.agent.tone]} · ${AGENT_HOURS[state.agent.hours]}</small></span>
        <input type="checkbox" class="g-switch" data-act="agent-toggle" ${state.agent.on ? "checked" : ""} aria-label="Ligar agente">
      </div>
      <p class="agent-preview">${esc(state.agent.greeting)}</p>
      <p class="soft">Manual: ${rulesOn} regras obrigatórias. ${state.agent.handoff ? "Passa para humano quando pedirem." : "Não passa sozinho."}</p>
    </section>
  </div>`;
}

function pageWhatsApp() {
  const packed = pagedThreads();
  const list = packed.slice;
  const threadId = chatThreadId();
  const open = threadId ? findThread(decodeURIComponent(threadId)) : null;
  if (open) state.wa.chat = open.id;
  const live = state.wa.on;
  const waiting = unreadTotal();
  const from = packed.total ? packed.start + 1 : 0;
  const to = packed.start + list.length;
  const chatLine = state.evo.chatsLoading
    ? "Buscando as conversas mais recentes…"
    : state.evo.chatsError
      ? state.evo.chatsError
      : !evoConfigured()
        ? "Conecte a Evolution em Ajustes para ver o WhatsApp."
        : packed.total > CHAT_PAGE
          ? `${from}–${to} das ${packed.total} conversas, as mais recentes primeiro.`
          : waiting
            ? `${waiting} ${waiting === 1 ? "mensagem não lida" : "mensagens não lidas"}.`
            : `${packed.total} ${packed.total === 1 ? "conversa" : "conversas"}, as mais recentes primeiro.`;

  if (!open) {
    const empty = !packed.total
      ? `<p class="empty">${!evoConfigured() ? `Nada aqui até conectar a Evolution. <a href="#/settings">Abrir Ajustes</a>` : state.evo.chatsLoading ? "Buscando conversas…" : state.evo.chatsError ? esc(state.evo.chatsError) : "Nenhuma conversa na Evolution ainda."}</p>`
      : "";
    const pager = packed.total > CHAT_PAGE
      ? `<nav class="wa-pages" aria-label="Páginas das conversas">
          ${btn("Anteriores", "g-quiet g-sm", `data-act="wa-page" data-p="${packed.page - 1}"${packed.page <= 1 ? " disabled" : ""}`)}
          <span>${from}–${to} de ${packed.total}</span>
          ${btn("Mais antigas", "g-quiet g-sm", `data-act="wa-page" data-p="${packed.page + 1}"${packed.page >= packed.pages ? " disabled" : ""}`)}
        </nav>`
      : "";
    return `<header class="head"><div>
      <h1>Chat</h1>
      <p>${esc(chatLine)}</p>
    </div></header>
    <section class="glass glass-light g-card wa-list">
      <header class="g-card-top">
        <h3>Conversas</h3>
        ${btn(state.evo.chatsLoading ? "Buscando…" : "Atualizar", "g-quiet g-sm on-well", `data-act="evo-chats"${state.evo.chatsLoading ? " disabled" : ""}`)}
      </header>
      ${list.length ? list.map((t) => `<button type="button" class="thread" data-act="wa-thread" data-id="${esc(t.id)}">
        ${evoPortrait({ face: t.face, profilePicUrl: t.pic, pushName: t.name }, 48)}
        <span><b>${esc(t.name)}</b><small>${esc(t.preview)}</small></span>
        <span class="thread-end"><small>${esc(t.when)}</small>
          ${agentMuted(t) ? `<i class="wa-pill" data-kind="humano">silêncio</i>` : t.unreadCount ? unreadBadge(t.unreadCount) : `<i class="wa-pill" data-kind="agente">lida</i>`}
        </span>
      </button>`).join("") : empty}
      ${pager}
    </section>`;
  }

  const assumed = state.wa.human || open.status === "humano";
  const booked = nextEventForThread(open);
  const ask = state.wa.calAsk;
  return `<div class="chat-screen">
    <header class="head chat-head">
      <button type="button" class="g-round chat-back" aria-label="Voltar" data-act="wa-back">${ico("chevL")}</button>
      ${evoPortrait({ face: open.face, profilePicUrl: open.pic, pushName: open.name, picKey: open.picKey, jid: open.jid }, 44, { retry: true })}
      <div>
        <h1>${esc(open.name)}</h1>
        ${open.phone ? `<p>${esc(open.phone)}</p>` : ""}
      </div>
      <div class="chat-head-acts">
        ${booked ? `<button type="button" class="g-round chat-cal" aria-label="Abrir agenda" title="Há horário na agenda" data-act="cal-ask">${ico("cal")}</button>` : ""}
        <div class="chat-more">
          <button type="button" class="g-round" aria-label="Mais opções" aria-expanded="${!!state.wa.menu}" data-act="chat-menu">${ico("dots")}</button>
          ${state.wa.menu ? `<div class="chat-menu" role="menu">
            <label class="chat-menu-row">${live ? "Sessão ligada" : "Sessão pausada"}<input type="checkbox" class="g-switch" data-act="wa-toggle" ${live ? "checked" : ""}></label>
            <label class="chat-menu-row">${assumed ? "Você assumiu" : "Assumir"}<input type="checkbox" class="g-switch" data-act="wa-human" ${assumed ? "checked" : ""}></label>
            <button type="button" class="chat-menu-row" data-act="cal-from-chat">Criar agenda</button>
          </div>` : ""}
        </div>
      </div>
    </header>
    ${ask ? `<div class="chat-ask" role="dialog" aria-label="Abrir agenda">
      <p>${esc(open.name)} já tem horário ${fmtDate(ask.day)}, às ${esc(ask.t)}${ask.title ? ` · ${esc(ask.title)}` : ""}. Ir para a agenda?</p>
      <div>${btn("Ir", "g-primary g-sm", 'data-act="cal-goto"')}${btn("Agora não", "g-quiet g-sm", 'data-act="cal-ask-no"')}</div>
    </div>` : ""}
    <div class="glass chat chat-full">
      <ul class="bubbles">${open.msgsLoading ? "<li><p>Carregando mensagens…</p></li>" : (open.msgs || []).length ? open.msgs.map((m) => {
        const me = m.who === "me" || m.who === "agent";
        const tag = m.who === "agent" ? `<small>${esc(state.agent.name)}</small>` : m.who === "me" ? "<small>Você</small>" : "";
        return `<li data-me="${me}" data-who="${m.who}">${tag}${bubbleInner(m)}</li>`;
      }).join("") : "<li><p>Nenhuma mensagem ainda.</p></li>"}</ul>
      <div class="chat-dock">
        <footer><form data-act="wa-send" data-id="${open.id}">${ico("plus")}<input placeholder="${agentMuted(open) ? "O bot não responde este contato" : state.wa.human || !live || !state.agent.on ? "Escrever no WhatsApp" : esc(state.agent.name) + " está respondendo…"}" name="msg" autocomplete="off">${btn("Enviar", "g-primary g-sm")}</form></footer>
      </div>
    </div>
  </div>`;
}

function pageCalendar() {
  const iso = selectedDayISO();
  const ev = dayEvents(iso);
  const days = weekDays();
  return `<header class="head"><div>
    <h1>Agenda</h1>
    <p>${ev.length} ${ev.length === 1 ? "horário" : "horários"} neste dia.</p>
  </div></header>
  <div class="agenda">
    <div class="g-x g-week" role="group" aria-label="Dia">
      <div class="g-date-top">
        <button type="button" class="g-round" aria-label="Semana anterior" data-act="cal-week" data-d="-1">${ico("chevL")}</button>
        <b aria-live="polite">${fmtDate(iso)}</b>
        <button type="button" class="g-round" aria-label="Próxima semana" data-act="cal-week" data-d="1">${ico("chev")}</button>
      </div>
      <div class="g-week-row">
        <div class="g-week-days">
          ${days.map((d) => `<button type="button" data-on="${d.i === state.calDay}" aria-pressed="${d.i === state.calDay}" data-act="cal-day" data-i="${d.i}">
            <small>${d.d}</small><b>${d.n}</b><span>${Array.from({ length: Math.min(d.dots, 3) }).map(() => "<i></i>").join("")}</span>
          </button>`).join("")}
        </div>
      </div>
    </div>
    ${ev.map((e) => `<button type="button" class="agenda-row" data-act="cal-edit" data-id="${esc(e.id)}">
      <time>${esc(e.t)}</time>
      ${evoPortrait({ face: e.face, pushName: e.who || e.contact || e.title, profilePicUrl: e.pic }, 44)}
      <span><b>${esc(e.title)}</b><small>${esc(e.contact || e.sub || "")}</small></span>
    </button>`).join("")}
    ${ev.length ? "" : '<p class="empty">Nada marcado.</p>'}
    ${state.calForm ? calFormHTML() : btn(`${ico("plus")}Marcar um horário`, "g-quiet g-md on-well", 'data-act="cal-new"')}
  </div>`;
}

function contactSourceLine() {
  if (state.evo.loading) return "Buscando na Evolution…";
  if (!evoConfigured()) return "Conecte a Evolution em Ajustes para ver os tutores reais.";
  if (state.evo.error) return state.evo.error;
  const n = peopleList().length;
  const conn = state.evo.connection ? ` · WhatsApp ${state.evo.connection === "open" ? "ligado" : state.evo.connection}` : "";
  if (!n) return `Nenhum contato na Evolution ainda${conn}.`;
  return `${n} ${n === 1 ? "contato ao vivo" : "contatos ao vivo"}${conn}.`;
}
function pageContacts() {
  const all = peopleList();
  const q = state.peopleQ.trim().toLowerCase();
  const filtered = all.filter((c) => {
    const blob = `${c.pushName} ${c.phone}`.toLowerCase();
    return !q || blob.includes(q);
  });
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / CHAT_PAGE) || 1);
  const page = Math.min(contactsListPage(), pages);
  const start = (page - 1) * CHAT_PAGE;
  const list = filtered.slice(start, start + CHAT_PAGE);
  const from = total ? start + 1 : 0;
  const to = start + list.length;
  const live = state.evo.live && evoConfigured();
  const range = total > CHAT_PAGE ? ` · ${from}–${to} de ${total}, A–Z` : total ? " · A–Z" : "";
  const pager = total > CHAT_PAGE
    ? `<nav class="wa-pages" aria-label="Páginas dos contatos">
        ${btn("Anteriores", "g-quiet g-sm", `data-act="people-page" data-p="${page - 1}"${page <= 1 ? " disabled" : ""}`)}
        <span>${from}–${to} de ${total}</span>
        ${btn("Próximos", "g-quiet g-sm", `data-act="people-page" data-p="${page + 1}"${page >= pages ? " disabled" : ""}`)}
      </nav>`
    : "";
  return `<header class="head"><div>
    <h1>Contatos</h1>
    <p>${esc(contactSourceLine())}${esc(range)}</p>
  </div></header>
  ${state.evo.error ? `<p class="evo-err">${esc(state.evo.error)}</p>` : ""}
  <div class="people-toolbar">
    ${all.length ? `<div class="g-field g-search people-search">${ico("search")}<input aria-label="Buscar contatos" placeholder="Nome ou número" type="search" value="${esc(state.peopleQ)}" data-act="search-contacts"></div>` : "<span></span>"}
    ${live ? `<i class="wa-pill" data-kind="agente">ao vivo</i>` : ""}
    ${btn(state.evo.loading ? "Buscando…" : "Atualizar", "g-quiet g-sm on-well", `data-act="evo-sync"${state.evo.loading ? " disabled" : ""}`)}
  </div>
  <section class="glass glass-light g-card people-card">
    ${list.length ? `<ul class="people">${list.map((c) => `<li>
      <button type="button" class="person-row" data-act="open-contact" data-jid="${esc(c.remoteJid)}" data-slug="${esc(c.slug)}">
        ${evoPortrait(c, 46)}
        <span><b>${esc(c.pushName || "Contato")}</b>${c.phone ? `<small>${esc(c.phone)}</small>` : ""}</span>
        <span class="person-end">
          ${unreadBadge(threads().find((t) => samePerson(t, c) || t.jid === c.remoteJid)?.unreadCount) || `<i class="wa-pill" data-kind="${c.isMyContact ? "agente" : "humano"}">${c.isMyContact ? "salvo" : "WhatsApp"}</i>`}
          ${ico("inbox")}
        </span>
      </button>
    </li>`).join("")}</ul>${pager}` : `<p class="empty">${!evoConfigured() ? `Nada aqui até conectar a Evolution. <a href="#/settings">Abrir Ajustes</a>` : q ? "Nenhum contato com esse filtro." : "A Evolution não devolveu contatos."}</p>`}
  </section>`;
}

function pageAgent() {
  const a = state.agent;
  const rules = a.rules || [];
  const onCount = rules.filter((r) => r.on).length;
  return `<header class="head"><div>
    <h1>Agente</h1>
    <p>Configure quem responde o chat. O manual de regras é obrigatório: ${onCount} ${onCount === 1 ? "regra ligada" : "regras ligadas"}.</p>
  </div></header>
  <div class="agent-grid">
    <section class="glass glass-light g-card">
      <div class="g-line">
        <span><b>${a.on ? "Agente ligado" : "Agente pausado"}</b><small>${a.on ? `${esc(a.name)} responde as conversas da sessão.` : "As mensagens ficam para a equipe."}</small></span>
        <input type="checkbox" class="g-switch" data-act="agent-toggle" ${a.on ? "checked" : ""} aria-label="Ligar agente">
      </div>
      <div class="agent-preview">
        <b>${esc(a.name)}</b>
        <small>${esc(a.role)} · ${AGENT_TONES[a.tone]} · ${AGENT_HOURS[a.hours]}</small>
        <p>${esc(a.greeting)}</p>
      </div>
    </section>
    <section class="glass glass-light g-card">
      <h3>Quem responde o chat</h3>
      <form class="evo-form agent-form" data-act="agent-save">
        <div class="g-field"><input name="name" placeholder=" " value="${esc(a.name)}"><label>Nome no chat</label></div>
        <div class="g-field"><input name="role" placeholder=" " value="${esc(a.role)}"><label>Função</label></div>
        <div>
          <p class="soft" style="margin-bottom:8px">Tom</p>
          <div role="radiogroup" aria-label="Tom" class="g-seg g-wide">
            ${AGENT_TONES.map((n, i) => `<label data-on="${a.tone === i}"><input type="radio" name="tone" value="${i}" ${a.tone === i ? "checked" : ""}>${n}</label>`).join("")}
          </div>
        </div>
        <div class="g-field"><input name="greeting" placeholder=" " value="${esc(a.greeting)}"><label>Saudação</label></div>
        <div class="agent-area">
          <label for="agent-ins">Como falar</label>
          <textarea id="agent-ins" name="instructions" rows="4">${esc(a.instructions)}</textarea>
        </div>
        <div>
          <p class="soft" style="margin-bottom:8px">Quando atende</p>
          <div role="radiogroup" aria-label="Horário" class="g-seg g-wide">
            ${AGENT_HOURS.map((n, i) => `<label data-on="${a.hours === i}"><input type="radio" name="hours" value="${i}" ${a.hours === i ? "checked" : ""}>${n}</label>`).join("")}
          </div>
        </div>
        <label class="g-line" style="padding:0">
          <span><b>Passar para humano</b><small>Quando pedirem o Vinícius, uma emergência ou um plano nutricional.</small></span>
          <input type="checkbox" class="g-switch" name="handoff" ${a.handoff ? "checked" : ""}>
        </label>
        ${btn("Salvar agente", "g-primary g-sm")}
      </form>
    </section>
    <section class="glass glass-light g-card rules-card">
      <header class="g-card-top">
        <div>
          <h3>Quem o bot não responde</h3>
          <p class="soft">Lista preta curta: spam, equipe, cliente bloqueado. Não há lista branca — tutor novo entra. Grupos o bot ignora sozinho.</p>
        </div>
        <small class="g-tick">${(a.ignore || []).length}</small>
      </header>
      ${(a.ignore || []).length ? `<ul class="ignore-list">${(a.ignore || []).map((row, i) => `<li class="ignore-row">
        ${evoPortrait({ face: row.face, profilePicUrl: row.pic, pushName: ignoreLabel(row) }, 36)}
        <span><b>${esc(ignoreLabel(row))}</b><small>${esc(row.note || jidToPhone(row.jid) || row.jid)}</small></span>
        <button type="button" class="g-round" aria-label="Tirar da lista preta" data-act="agent-ignore-del" data-i="${i}">${ico("plus")}</button>
      </li>`).join("")}</ul>` : `<p class="empty">Ninguém na lista preta. O Jairzinho atende qualquer tutor.</p>`}
      <form class="rule-add" data-act="agent-ignore-add">
        ${peopleComboHTML("ignore")}
        <div class="g-field"><input name="note" placeholder=" "><label>Por quê (opcional)</label></div>
        ${btn(`${ico("plus")}Colocar na lista preta`, "g-quiet g-sm on-well", 'data-act="agent-ignore-add"')}
      </form>
    </section>
    <section class="glass glass-light g-card rules-card">
      <header class="g-card-top">
        <div>
          <h3>Manual de regras</h3>
          <p class="soft">O agente tem que seguir cada regra ligada, sem exceção.</p>
        </div>
        <small class="g-tick">${onCount}/${rules.length}</small>
      </header>
      <ol class="rule-list">
        ${rules.map((r, i) => `<li class="rule" data-on="${r.on}">
          <span class="rule-n">${String(i + 1).padStart(2, "0")}</span>
          <label class="g-check">
            <input type="checkbox" ${r.on ? "checked" : ""} data-act="agent-rule-toggle" data-i="${i}">
            <span class="g-box">${ico("check")}</span>
            <span class="g-check-text"><b>${esc(r.title)}</b><small>${esc(r.body)}</small></span>
          </label>
          <button type="button" class="g-round" aria-label="Remover regra" data-act="agent-rule-del" data-i="${i}">${ico("plus")}</button>
        </li>`).join("")}
      </ol>
      <form class="rule-add" data-act="agent-rule-add">
        <div class="g-field"><input name="title" placeholder=" " required><label>Título da regra</label></div>
        <div class="agent-area"><label for="rule-body">O que o agente é obrigado a fazer</label><textarea id="rule-body" name="body" rows="2" required></textarea></div>
        ${btn(`${ico("plus")}Incluir no manual`, "g-quiet g-sm on-well")}
      </form>
    </section>
  </div>`;
}

function pageSettings() {
  const dark = document.documentElement.dataset.theme !== "light";
  return `<header class="head"><div><h1>Ajustes</h1><p>Como o studio aparece na sua mesa.</p></div></header>
    <div class="prefs">
      <section class="glass glass-light g-card">
        <h3>Aparência</h3>
        <div class="g-line"><span><b>Modo escuro</b><small>Manter o vidro iluminado à noite.</small></span>${sky(dark)}</div>
      </section>
      <section class="glass glass-light g-card prefs-evo">
        <h3>Evolution API</h3>
        <p class="soft">Cole a URL pública, o nome da instância e a API key. O CRM testa na hora e mostra o resultado aqui.</p>
        <div class="evo-status" data-kind="${state.evo.loading ? "wait" : state.evo.error ? "bad" : state.evo.live ? "ok" : "idle"}">
          ${state.evo.loading ? "<b>Falando com a Evolution…</b><small>Pode levar alguns segundos.</small>"
            : state.evo.error ? `<b>Não conectou</b><small>${esc(state.evo.error)}</small>`
            : state.evo.live ? `<b>${state.evo.contacts.length} ${state.evo.contacts.length === 1 ? "contato ao vivo" : "contatos ao vivo"}</b><small>WhatsApp ${esc(state.evo.connection === "open" ? "ligado" : state.evo.connection || "conectado")}. <a href="#/contacts">Ver lista</a></small>`
            : "<b>Ainda não testou</b><small>Salve para buscar os tutores reais.</small>"}
        </div>
        <form class="evo-form" data-act="evo-save">
          <div class="g-field"><input name="url" placeholder=" " value="${esc(state.evo.url)}" autocomplete="url"><label>URL da Evolution</label></div>
          <div class="g-field"><input name="instance" placeholder=" " value="${esc(state.evo.instance)}" autocomplete="off"><label>Instância</label></div>
          <div class="g-field"><input name="key" type="password" placeholder=" " value="${esc(state.evo.key)}" autocomplete="off"><label>API key</label></div>
          <div class="g-field"><input name="openai" type="password" placeholder=" " value="${esc(state.evo.openai)}" autocomplete="off"><label>Chave Groq (gsk_…)</label></div>
          <p class="soft">Com a chave Groq, o áudio transcreve na nuvem (plano grátis). Sem chave, usa Whisper neste aparelho.</p>
          ${btn(state.evo.loading ? "Buscando…" : "Salvar e buscar contatos", "g-primary g-sm", `data-act="evo-save"${state.evo.loading ? " disabled" : ""}`)}
        </form>
      </section>
    </div>`;
}

function pageReports() {
  const kpis = [
    { k: "Consultas", n: "38", s: "neste mês" },
    { k: "Planos", n: "17", s: "dietas ativas" },
    { k: "WhatsApp", n: "62", s: "conversas" },
    { k: "Para você", n: "9", s: "o Jairzinho passou" },
  ];
  const kinds = [
    { b: "Consulta nutricional", s: "Dieta, ração, peso", end: "21" },
    { b: "Consulta clínica", s: "Retorno e exame", end: "12" },
    { b: "Retorno de plano", s: "Ajuste de porção", end: "5" },
  ];
  const pets = [
    { b: "Cães", s: "Mel, Max e outros", end: "22" },
    { b: "Gatos", s: "Luna, Mingau e outros", end: "14" },
    { b: "Outros", s: "Aves e silvestres", end: "2" },
  ];
  const places = [
    { b: "Pituba", s: "Studio de Cássio", end: "16" },
    { b: "Lauro de Freitas", s: "Retorno em casa", end: "9" },
    { b: "Barra", s: "WhatsApp e visita", end: "7" },
    { b: "Feira de Santana", s: "Amostra e follow-up", end: "6" },
  ];
  return `<header class="head"><div>
    <h1>Relatórios</h1>
    <p>Dezembro · Salvador e região.</p>
  </div></header>
  <div class="rep-kpis">
    ${kpis.map((x) => `<div class="glass glass-light g-card kpi"><small>${x.k}</small><b>${x.n}</b><small>${x.s}</small></div>`).join("")}
  </div>
  <div class="rep-grid">
    <section class="glass glass-light g-card">
      <header class="g-card-top"><h3>Por tipo</h3></header>
      <ul class="plain">${kinds.map((r) => `<li><span><b>${r.b}</b><small>${r.s}</small></span><b>${r.end}</b></li>`).join("")}</ul>
    </section>
    <section class="glass glass-light g-card">
      <header class="g-card-top"><h3>Por animal</h3></header>
      <ul class="plain">${pets.map((r) => `<li><span><b>${r.b}</b><small>${r.s}</small></span><b>${r.end}</b></li>`).join("")}</ul>
    </section>
    <section class="glass glass-light g-card">
      <header class="g-card-top"><h3>Onde atendeu</h3></header>
      <ul class="plain">${places.map((r) => `<li><span><b>${r.b}</b><small>${r.s}</small></span><b>${r.end}</b></li>`).join("")}</ul>
    </section>
  </div>`;
}

function moreSheet(cur) {
  const tiles = [
    ["/chat", "inbox", "Chat"],
    ["/agente", "agent", "Agente"],
    ["/contacts", "contacts", "Contatos"],
    ["/reports", "reports", "Relatórios"],
    ["/settings", "settings", "Ajustes"],
  ];
  return `<dialog class="glass g-modal g-sheet" aria-label="Mais" open>
    <div class="g-modal-in">
      <div class="g-grab"><i></i><h2>Mais</h2></div>
      <div class="more-grid">
        ${tiles.map(([href, icon, label]) => `<a data-on="${cur === href}" href="#${href}">${ico(icon)}${label}</a>`).join("")}
        <a href="#/sign-in">${ico("lock")}Sair</a>
      </div>
      ${btn("Pronto", "g-primary g-md g-wide g-sheet-done", 'data-act="more-close"')}
    </div>
  </dialog>`;
}

function viewFor(p) {
  if (p === "/" || p === "") return pageToday();
  if (isChat(p)) return pageWhatsApp();
  if (p.startsWith("/agente")) return pageAgent();
  if (p.startsWith("/calendar")) return pageCalendar();
  if (p.startsWith("/tasks")) return pageCalendar();
  if (p.startsWith("/settings")) return pageSettings();
  if (p.startsWith("/contacts")) return pageContacts();
  if (p.startsWith("/reports")) return pageReports();
  if (p.startsWith("/sign-in")) return `<header class="head"><div><h1>Studio de Cássio</h1><p>Você ainda está no demo.</p></div></header>
    <section class="glass glass-light g-card">${btn("Voltar para Hoje", "g-primary g-md", 'data-act="home"')}</section>`;
  return `<header class="head"><div><h1>Não encontrado</h1></div></header>`;
}

function pinChat() {
  const box = document.querySelector(".bubbles");
  if (!box) return;
  if (state.wa.stick !== false) box.scrollTop = box.scrollHeight;
  box.onscroll = () => {
    state.wa.stick = box.scrollHeight - box.scrollTop - box.clientHeight < 96;
  };
}
function render() {
  if (path().startsWith("/tasks")) {
    location.replace("#/calendar");
    return;
  }
  const p = path();
  const app = document.getElementById("app");
  const y = window.scrollY;
  app.innerHTML = `${side(p)}${tools()}<div class="main"><main>${viewFor(p)}</main></div>${phone(p)}${state.more ? moreSheet(p) : ""}`;
  document.documentElement.classList.toggle("chat-open", !!document.querySelector(".chat-screen"));
  placeSlides();
  pinChat();
  window.scrollTo(0, y);
}

function placeSlides() {
  document.querySelectorAll(".g-side-nav, .g-tabs, .g-seg, .g-week-row").forEach((nav) => {
    const on = nav.querySelector("[data-on=true]");
    const slide = nav.querySelector(".g-slide");
    if (!on || !slide) return;
    const nr = nav.getBoundingClientRect();
    const r = on.getBoundingClientRect();
    const pad = nav.classList.contains("g-tabs") ? 6 : nav.classList.contains("g-seg") ? 4 : 0;
    slide.style.opacity = "1";
    slide.style.inset = `${r.top - nr.top}px ${nr.right - r.right}px ${nr.bottom - r.bottom}px ${r.left - nr.left}px`;
    if (nav.classList.contains("g-tabs")) {
      slide.style.inset = `${pad}px ${nr.right - r.right + 0}px ${pad}px ${r.left - nr.left}px`;
    }
    slide.classList.add("is-set");
  });
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.glass_theme = dark ? "dark" : "light"; } catch {}
  paintScene();
}

function captureDraft(form) {
  if (!form) return;
  if (form.title) state.draft.calTitle = form.title.value;
  if (form.time) state.draft.calTime = form.time.value;
  if (form.dataset.act === "add-cal" && form.date) state.draft.calDate = form.date.value;
}
function onClick(e) {
  if (!e.target.closest(".people-combo")) closePeopleMenus();
  const openPick = e.target.closest("[data-act=people-open]");
  if (openPick) {
    openPeopleMenu(openPick.dataset.kind, openPick.value);
  }
  if (state.wa.menu && !e.target.closest(".chat-more")) {
    state.wa.menu = false;
    if (!e.target.closest("[data-act]")) { render(); return; }
  }
  const a = e.target.closest("a[href^='#']");
  if (a) {
    state.more = false;
    return;
  }
  const el = e.target.closest("[data-act]");
  if (!el) {
    if (e.target.closest("dialog") && e.target.tagName === "DIALOG") { state.more = false; render(); }
    return;
  }
  const act = el.dataset.act;
  if (act === "theme") { setTheme(el.getAttribute("aria-checked") !== "true"); render(); }
  if (act === "more") { state.more = true; render(); }
  if (act === "more-close") { state.more = false; render(); }
  if (act === "home") go("/");
  if (act === "fabric") { state.fabric = +el.dataset.i; render(); }
  if (act === "tick") {
    const ev = state.events.find((x) => x.id === el.dataset.id);
    if (ev) { ev.done = !ev.done; savePlan(); render(); }
  }
  if (act === "write") {
    const id = el.dataset.id;
    const t = findThread(id) || threads()[0];
    if (t) {
      state.wa.chat = t.id;
      state.wa.stick = true;
      go(`/chat/${encodeURIComponent(t.id)}`);
      fetchThreadMessages(t);
    } else go("/chat");
  }
  if (act === "cal-day") { state.calDay = +el.dataset.i; render(); }
  if (act === "cal-week") {
    state.calWeek += +el.dataset.d;
    render();
    return;
  }
  if (act === "cal-new") {
    if (state.calForm) {
      state.calForm = false;
      state.calEdit = null;
      delete state.link.cal;
    } else {
      openCalForm({ day: selectedDayISO(), link: null });
    }
    render();
    return;
  }
  if (act === "cal-edit") {
    const ev = state.events.find((x) => x.id === el.dataset.id);
    if (!ev) return;
    openCalForm({
      id: ev.id,
      title: ev.title,
      time: ev.t,
      day: ev.day,
      link: ev.chat ? { id: ev.chat, jid: ev.jid, name: ev.contact, face: ev.face, pic: ev.pic } : null,
    });
    if (!path().startsWith("/calendar")) go("/calendar");
    else render();
    return;
  }
  if (act === "cal-del") {
    state.events = state.events.filter((x) => x.id !== state.calEdit);
    state.calForm = false;
    state.calEdit = null;
    delete state.link.cal;
    savePlan();
    toast("Horário apagado.");
    render();
    return;
  }
  if (act === "cal-from-chat") {
    const t = findThread(state.wa.chat);
    openCalForm({ day: isoDay(), link: linkThread(t) });
    go("/calendar");
    return;
  }
  if (act === "chat-menu") {
    state.wa.menu = !state.wa.menu;
    render();
    return;
  }
  if (act === "cal-ask") {
    const t = findThread(state.wa.chat);
    const ev = nextEventForThread(t);
    if (!ev) return;
    state.wa.calAsk = { id: ev.id, day: ev.day, t: ev.t, title: ev.title };
    state.wa.menu = false;
    render();
    return;
  }
  if (act === "cal-ask-no") {
    state.wa.calAsk = null;
    render();
    return;
  }
  if (act === "cal-goto") {
    const ev = state.events.find((x) => x.id === state.wa.calAsk?.id) || nextEventForThread(findThread(state.wa.chat));
    state.wa.calAsk = null;
    if (!ev) return;
    jumpToDay(ev.day);
    state.calForm = false;
    state.calEdit = null;
    go("/calendar");
    return;
  }
  if (act === "add-cal") {
    const form = el.closest("form");
    if (form) addCalFromForm(form);
    return;
  }
  if (act === "people-clear") {
    const form = el.closest("form");
    captureDraft(form);
    delete state.link[el.dataset.kind];
    render();
    requestAnimationFrame(() => {
      document.querySelector(`.people-combo[data-kind="${el.dataset.kind}"] input`)?.focus();
    });
    return;
  }
  if (act === "link-contact") {
    const form = el.closest("form");
    captureDraft(form);
    const kind = el.dataset.kind;
    if (!kind) return;
    const id = el.dataset.id || "";
    const pick = id ? {
      id,
      jid: el.dataset.jid || "",
      name: el.dataset.name || "",
      face: el.dataset.face || "",
      pic: el.dataset.pic || "",
    } : null;
    if (kind === "ignore") {
      addIgnorePerson(pick, form?.note?.value);
      return;
    }
    state.link[kind] = pick;
    render();
    return;
  }
  if (act === "agent-toggle") {
    state.agent.on = el.checked;
    saveAgent();
    toast(state.agent.on ? `${state.agent.name} voltou a responder.` : "Agente pausado.");
    render();
  }
  if (act === "agent-rule-toggle") {
    const r = state.agent.rules[+el.dataset.i];
    if (r) { r.on = el.checked; saveAgent(); render(); }
  }
  if (act === "agent-rule-del") {
    state.agent.rules.splice(+el.dataset.i, 1);
    saveAgent();
    toast("Regra fora do manual.");
    render();
  }
  if (act === "agent-ignore-add") {
    const form = el.closest("form");
    if (form) addIgnoreFromForm(form);
    return;
  }
  if (act === "agent-ignore-del") {
    state.agent.ignore.splice(+el.dataset.i, 1);
    saveAgent();
    toast("Fora da lista preta. O bot pode responder de novo.");
    render();
    return;
  }
  if (act === "agent-ignore-toggle") {
    const jid = el.dataset.jid;
    if (!jid) return;
    const i = ignoreIndex(jid);
    if (i >= 0) {
      state.agent.ignore.splice(i, 1);
      toast("O bot volta a atender este contato.");
    } else {
      state.agent.ignore.push({ jid, name: el.dataset.name || "", note: "Pelo chat" });
      toast("O bot não responde este contato.");
    }
    saveAgent();
    render();
    return;
  }
  if (act === "wa-toggle") {
    const box = el.matches("input") ? el : el.querySelector("input");
    state.wa.on = box ? box.checked : !state.wa.on;
    if (state.wa.on) state.wa.started = Date.now();
    toast(state.wa.on ? "Sessão do WhatsApp ligada." : "Sessão pausada.");
    render();
  }
  if (act === "wa-human") {
    const box = el.matches("input") ? el : el.querySelector("input");
    state.wa.human = box ? box.checked : !state.wa.human;
    const t = findThread(state.wa.chat);
    if (t) t.status = state.wa.human ? "humano" : "agente";
    toast(state.wa.human ? "Você assumiu a conversa." : "O agente voltou a atender.");
    render();
  }
  if (act === "wa-page") {
    const page = Math.max(1, Number(el.dataset.p) || 1);
    state.wa.listPage = page;
    go(chatListHref(page));
    return;
  }
  if (act === "wa-thread") {
    const thread = findThread(el.dataset.id);
    if (!thread) return;
    state.wa.chat = thread.id;
    state.wa.stick = true;
    state.wa.listPage = chatListPage();
    go(`/chat/${encodeURIComponent(thread.id)}`);
    ensureThreadPic(thread);
    fetchThreadMessages(thread);
  }
  if (act === "wa-media") {
    const msg = findOpenMsg(el.dataset.id);
    if (msg) loadMsgMedia(msg);
    return;
  }
  if (act === "wa-audio-toggle") {
    const msg = findOpenMsg(el.dataset.id);
    if (!msg) return;
    if (msg.mediaSrc) toggleAudioEl(msg.id);
    else {
      msg.wantPlay = true;
      loadMsgMedia(msg);
    }
    return;
  }
  if (act === "wa-transcribe") {
    const msg = findOpenMsg(el.dataset.id);
    if (msg) transcribeMsg(msg);
    return;
  }
  if (act === "evo-pic") {
    const jid = el.dataset.jid;
    if (!jid || !evoConfigured()) return;
    toast("Buscando a foto na Evolution…");
    pullPortrait(jid).then((ok) => {
      toast(ok ? "Foto atualizada." : "A Evolution não devolveu foto. No WhatsApp a privacidade pode estar só para contatos.", ok ? "ok" : "bad");
      render();
    });
    return;
  }
  if (act === "evo-chats") {
    if (!evoConfigured()) {
      toast("Conecte a Evolution em Ajustes.", "bad");
      go("/settings");
      return;
    }
    fetchEvolutionChats(false);
  }
  if (act === "wa-back") go(chatListHref(state.wa.listPage || 1));
  if (act === "evo-save") {
    if (!el.closest("button")) return;
    saveEvoForm(el.closest("form"));
    return;
  }
  if (act === "evo-sync") {
    if (!evoConfigured()) {
      toast("Conecte a Evolution em Ajustes.", "bad");
      go("/settings");
      return;
    }
    fetchEvolutionContacts();
    fetchEvolutionChats(true);
  }
  if (act === "people-page") {
    const page = Math.max(1, Number(el.dataset.p) || 1);
    state.peoplePage = page;
    go(page > 1 ? `/contacts?p=${page}` : "/contacts");
    return;
  }
  if (act === "open-contact") {
    const jid = el.dataset.jid;
    const slug = el.dataset.slug;
    const c = peopleList().find((x) => x.remoteJid === jid) || findPerson(jid);
    const bucket = evoConfigured() ? state.evo.threads : WA;
    let t = bucket.find((x) => x.jid === jid || (c && samePerson(x, c)));
    if (!t) {
      t = {
        id: slug || jidDigits(c?.pnJid || jid),
        jid,
        name: c?.pushName || c?.phone || "Contato",
        face: c?.face || "",
        pic: c?.profilePicUrl || "",
        phone: c?.phone || "",
        pnJid: c?.pnJid || "",
        lid: c?.lid || "",
        status: "agente",
        unread: false,
        when: "agora",
        at: Date.now(),
        preview: "Nova conversa",
        msgs: [],
      };
      bucket.unshift(t);
    } else {
      applyContactToThread(t, c);
    }
    state.wa.chat = t.id;
    state.wa.stick = true;
    go(`/chat/${encodeURIComponent(t.id)}`);
    ensureThreadPic(t);
    fetchThreadMessages(t);
  }
}

function onSubmit(e) {
  const form = e.target.closest("form[data-act]");
  if (!form) return;
  e.preventDefault();
  if (form.dataset.act === "wa-send") {
    const v = form.msg.value.trim();
    if (!v) return;
    const t = findThread(form.dataset.id);
    if (!t) return;
    const asAgent = state.agent.on && state.wa.on && !state.wa.human;
    t.msgs.push({ who: asAgent ? "agent" : "me", t: v });
    t.preview = (asAgent ? state.agent.name + ": " : "Você: ") + v;
    t.unread = false;
    state.wa.stick = true;
    render();
  }
  if (form.dataset.act === "add-cal") addCalFromForm(form);
  if (form.dataset.act === "evo-save") {
    saveEvoForm(form);
  }
  if (form.dataset.act === "agent-save") {
    state.agent.name = (form.name.value || "Jairzinho").trim();
    state.agent.domain = "vet";
    state.agent.role = (form.role.value || "").trim();
    state.agent.greeting = (form.greeting.value || "").trim();
    state.agent.instructions = (form.instructions.value || "").trim();
    state.agent.tone = +(form.tone.value || 0);
    state.agent.hours = +(form.hours.value || 0);
    state.agent.handoff = !!form.handoff.checked;
    saveAgent();
    toast(`${state.agent.name} salvo.`);
    render();
  }
  if (form.dataset.act === "agent-rule-add") {
    const title = form.title.value.trim();
    const body = form.body.value.trim();
    if (!title || !body) return;
    state.agent.rules.push({ on: true, title, body });
    saveAgent();
    toast("Regra no manual.");
    render();
  }
  if (form.dataset.act === "agent-ignore-add") addIgnoreFromForm(form);
}
function addIgnorePerson(pick, note) {
  const q = String(pick?.jid || pick?.id || "").trim();
  if (!q) {
    toast("Escolha um contato da lista.", "bad");
    return;
  }
  const jid = q.includes("@") ? q : (q.replace(/\D/g, "") || q);
  if (isIgnoredJid(jid, pick || { jid })) {
    toast("Já está na lista preta.", "bad");
    return;
  }
  const digits = jid.replace(/\D/g, "");
  const c = findPerson(jid)
    || peopleList().find((x) => ignoreKey(x.remoteJid) === ignoreKey(jid) || jidDigits(x.remoteJid) === digits)
    || findThread(pick?.id || jid);
  state.agent.ignore.push({
    jid: c?.remoteJid || c?.jid || jid,
    name: pick?.name || c?.pushName || c?.name || "",
    note: String(note || "").trim(),
    face: pick?.face || c?.face || "",
    pic: pick?.pic || c?.profilePicUrl || c?.pic || "",
  });
  delete state.link.ignore;
  saveAgent();
  toast("Na lista preta. O bot não responde.");
  render();
}
function addIgnoreFromForm(form) {
  if (!form) return;
  const note = (form.note?.value || "").trim();
  const linked = state.link.ignore;
  if (linked?.jid || linked?.id) {
    addIgnorePerson(linked, note);
    return;
  }
  const who = (form.peopleQ?.value || form.who?.value || "").trim();
  const hits = who ? peopleHits(who, 1, { fromContacts: true, skipIgnored: true }) : [];
  if (hits[0]) {
    addIgnorePerson(hits[0], note);
    return;
  }
  if (!who) {
    toast("Escolha um contato da lista.", "bad");
    return;
  }
  addIgnorePerson({ id: who, jid: who.includes("@") ? who : who.replace(/\D/g, "") }, note);
}

function onInput(e) {
  const agentForm = e.target.closest("form[data-act=agent-save]");
  if (agentForm && (e.target.name === "tone" || e.target.name === "hours")) {
    const seg = e.target.closest(".g-seg");
    if (seg) {
      seg.querySelectorAll("label").forEach((l) => { l.dataset.on = l.contains(e.target) ? "true" : "false"; });
      placeSlides();
    }
  }
  if (e.target.name === "peopleQ") {
    openPeopleMenu(e.target.dataset.kind, e.target.value);
    return;
  }
  if (e.target.dataset.act === "search-contacts") {
    state.peopleQ = e.target.value;
    state.peoplePage = 1;
    const caret = e.target.selectionStart;
    if (/[?&]p=/.test(path())) {
      go("/contacts");
      return;
    }
    render();
    const n = document.querySelector("[data-act=search-contacts]");
    if (n) { n.focus(); n.setSelectionRange(caret, caret); }
  }
}

function toast(text, kind = "ok") {
  const box = document.querySelector(".g-toasts");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "glass g-toast";
  el.dataset.kind = kind;
  el.innerHTML = `<span class="g-toast-icon">${ico(kind === "bad" ? "plus" : "check")}</span><b>${esc(text)}</b>`;
  box.appendChild(el);
  setTimeout(() => el.remove(), kind === "bad" ? 4200 : 2800);
}

function paintScene() {
  const c = document.getElementById("scene");
  const ctx = c.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = innerWidth, h = innerHeight;
  c.width = w * dpr; c.height = h * dpr;
  c.style.width = w + "px"; c.style.height = h + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const dark = document.documentElement.dataset.theme !== "light";
  const g = ctx.createRadialGradient(w * 0.18, h * 0.38, 20, w * 0.45, h * 0.55, Math.max(w, h) * 0.95);
  if (dark) {
    g.addColorStop(0, "#2a63c9");
    g.addColorStop(0.38, "#1a3d8a");
    g.addColorStop(0.72, "#4a2a3a");
    g.addColorStop(1, "#1a1428");
  } else {
    g.addColorStop(0, "#d7ebfb");
    g.addColorStop(0.45, "#c5dcf3");
    g.addColorStop(1, "#f3d5c8");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const g2 = ctx.createRadialGradient(w * 0.92, h * 0.08, 10, w * 0.78, h * 0.18, w * 0.7);
  g2.addColorStop(0, dark ? "rgba(176,72,48,.55)" : "rgba(232,140,110,.35)");
  g2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);
}

function boot() {
  try {
    loadEvoConfig();
    loadAgent();
    loadPlan();
    paintScene();
    addEventListener("resize", () => { paintScene(); placeSlides(); });
    addEventListener("hashchange", render);
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    document.addEventListener("input", onInput);
    document.addEventListener("focusin", (e) => {
      if (e.target.name === "peopleQ") openPeopleMenu(e.target.dataset.kind, e.target.value);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.name === "peopleQ") {
        e.preventDefault();
        const hit = e.target.closest(".people-combo")?.querySelector(".people-hit");
        if (hit) hit.click();
      }
    });
    render();
    if (evoConfigured()) {
      fetchEvolutionContacts();
      fetchEvolutionChats(true);
    }
  } catch (err) {
    console.error(err);
  }
  setTimeout(() => {
    const bootEl = document.getElementById("boot");
    const appEl = document.getElementById("app");
    if (bootEl) bootEl.hidden = true;
    if (appEl) appEl.hidden = false;
    try { paintScene(); } catch {}
  }, 400);
}

boot();
