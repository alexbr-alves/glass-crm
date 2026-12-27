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
  chev: "m9.500 6.500 5.500 5.500-5.500 5.500",
  chevL: "m14.500 6.500-5.500 5.500 5.500 5.500",
  lock: "M7 10.500h10a1.500 1.500 0 0 1 1.500 1.500v6a1.500 1.500 0 0 1-1.500 1.500H7A1.500 1.500 0 0 1 5.500 18v-6A1.500 1.500 0 0 1 7 10.500ZM8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500",
  wa: "M12 4.5A7.5 7.5 0 0 0 5.6 16.2L4.5 19.5l3.4-1A7.5 7.5 0 1 0 12 4.5ZM9.2 9.2c.2-.5.5-.5.7-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.2.6l-.3.3c-.1.2-.1.4.1.6.4.6 1 1.2 1.6 1.6.6.5 1.2.9 1.8 1.1.2.1.4 0 .6-.1l.4-.4c.2-.1.4-.1.6 0l1.4.8c.3.1.4.3.4.5v.5c0 .2-.1.5-.4.7-.3.3-.8.5-1.2.5h-.4c-1.6-.2-3.1-1-4.4-2.1-1.2-1.1-2-2.6-2.4-4.1-.1-.4 0-.8.3-1.2Z",
  agent: "M11.2 4.2 12.5 9.4 17.8 10.8 12.5 12.2 11.2 17.4 9.9 12.2 4.6 10.8 9.9 9.4Z M18.4 4.4 19 6.2 20.8 6.8 19 7.4 18.4 9.2 17.8 7.4 16 6.8 17.8 6.2Z M6.6 16.2 7.1 17.6 8.5 18.1 7.1 18.6 6.6 20 6.1 18.6 4.7 18.1 6.1 17.6Z",
};

const state = {
  fabric: 0,
  dayDone: [false, false, false],
  todos: [
    { t: "Assumir a conversa do Marcos no WhatsApp", on: false },
    { t: "Confirmar o horário das 15:00 com a Jaqueline", on: false },
    { t: "Revisar o manual de regras do agente", on: true },
    { t: "Atualizar os contatos na Evolution", on: false },
    { t: "Responder a Lúcia sobre a dieta da Luna", on: false },
  ],
  extraTodos: [],
  calDay: 6,
  taskBy: 0,
  more: false,
  peopleQ: "",
  wa: {
    on: true,
    chat: "ines",
    human: false,
    started: Date.now() - 1000 * 60 * 64,
  },
  evo: {
    url: "",
    instance: "",
    key: "",
    loading: false,
    error: "",
    live: false,
    contacts: [],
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
    rules: [
      { on: true, title: "Idioma", body: "Falar só em português do Brasil. Sem inglês, sem giria de outro país." },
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

const TASKS = [
  { t: "Assumir a conversa do Marcos no WhatsApp", sub: "Chat · humano", who: "Vinícius", face: "vinicius", due: "Hoje", g: "Hoje" },
  { t: "Confirmar o horário das 15:00 com a Jaqueline", sub: "Agenda", who: "Vinícius", face: "vinicius", due: "Hoje", g: "Hoje" },
  { t: "Responder a Lúcia sobre a dieta da Luna", sub: "Chat · agente", who: "Vinícius", face: "vinicius", due: "Amanhã", g: "Esta semana" },
  { t: "Revisar o manual de regras do agente", sub: "Agente", who: "Vinícius", face: "vinicius", due: "ter 29 dez", g: "Esta semana" },
  { t: "Buscar tutores na Evolution", sub: "Contatos", who: "Camila Rocha", face: "priya", due: "qua 30 dez", g: "Esta semana" },
  { t: "Passar o follow-up da Juliana para o agente", sub: "Chat", who: "Vinícius", face: "vinicius", due: "sex 1 jan", g: "Esta semana" },
  { t: "Arquivar conversas encerradas", sub: "Chat", who: "Camila Rocha", face: "priya", due: "Depois", g: "Depois" },
  { t: "Atualizar horário de atendimento do agente", sub: "Agente", who: "Camila Rocha", face: "priya", due: "Depois", g: "Depois" },
];

const WEEK = [
  { d: "seg", n: 21, dots: 1 },
  { d: "ter", n: 22, dots: 1 },
  { d: "qua", n: 23, dots: 1 },
  { d: "qui", n: 24, dots: 1 },
  { d: "sex", n: 25, dots: 0 },
  { d: "sáb", n: 26, dots: 0 },
  { d: "dom", n: 27, dots: 3 },
];

const CAL_EVENTS = {
  6: [
    { t: "15:00", title: "Avaliação nutricional · Mel", sub: "Jaqueline Ribeiro · Pituba, 60 min", img: "img/pets/thor.jpg", who: "Jaqueline Ribeiro", face: "zola", chat: "ines" },
    { t: "16:30", title: "Retorno · Max", sub: "André Pereira · Lauro de Freitas, 45 min", img: "img/pets/max.jpg", who: "André Pereira", face: "arjun", chat: "marco" },
    { t: "18:00", title: "Ajuste de dieta · Mingau", sub: "Juliana Costa · WhatsApp, 30 min", img: "img/pets/mochi.jpg", who: "Camila Rocha", face: "priya", chat: "yuna" },
  ],
};

const DEMO_EVO_CONTACTS = [
  { remoteJid: "5571988124401@s.whatsapp.net", pushName: "Lúcia Souza", face: "maya", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5571976402218@s.whatsapp.net", pushName: "Marcos Oliveira", face: "marco", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5573991027744@s.whatsapp.net", pushName: "Francisco Andrade", face: "frank", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5571984550190@s.whatsapp.net", pushName: "Juliana Costa", face: "yuna", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5571967023310@s.whatsapp.net", pushName: "Jaqueline Ribeiro", face: "zola", isGroup: false, isWAContact: true, isMyContact: false, instance: "studio-cassio" },
  { remoteJid: "5571912048890@s.whatsapp.net", pushName: "André Pereira", face: "arjun", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5575940182266@s.whatsapp.net", pushName: "Rosa Almeida", face: "rosa", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5571993304412@s.whatsapp.net", pushName: "José Nascimento", face: "viktor", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5577988770012@s.whatsapp.net", pushName: "Samuel Lima", face: "sami", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
  { remoteJid: "5574987711334@s.whatsapp.net", pushName: "Nádia Ferreira", face: "nadia", isGroup: false, isWAContact: true, isMyContact: false, instance: "studio-cassio" },
  { remoteJid: "5571933447788@s.whatsapp.net", pushName: "Carla Mendes", face: "carla", isGroup: false, isWAContact: true, isMyContact: true, instance: "studio-cassio" },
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
  return String(jid || "").split("@")[0].replace(/\D/g, "");
}
function jidToPhone(jid) {
  const n = jidDigits(jid);
  if (n.startsWith("55") && n.length >= 12) {
    const ddd = n.slice(2, 4);
    const rest = n.slice(4);
    if (rest.length === 9) return `+55 ${ddd} ${rest.slice(0, 5)}-${rest.slice(5)}`;
    return `+55 ${ddd} ${rest.slice(0, 4)}-${rest.slice(4)}`;
  }
  return n ? `+${n}` : "";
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
    phone: jidToPhone(remoteJid),
    slug: raw.slug || contactSlug({ pushName, remoteJid }),
  };
}
function evoPortrait(c, s) {
  if (c.profilePicUrl) return `<img class="face" alt="" src="${esc(c.profilePicUrl)}" style="width:${s}px;height:${s}px">`;
  if (c.face) return face(c.face, s);
  const letter = (c.pushName || "?").trim().charAt(0).toUpperCase();
  return `<span class="face" style="width:${s}px;height:${s}px;font-size:${(s * 0.36).toFixed(2)}px">${esc(letter)}</span>`;
}
function loadEvoConfig() {
  try {
    const raw = localStorage.glass_evo;
    if (!raw) return;
    const cfg = JSON.parse(raw);
    state.evo.url = cfg.url || "";
    state.evo.instance = cfg.instance || "";
    state.evo.key = cfg.key || "";
  } catch {}
}
function loadAgent() {
  try {
    const raw = localStorage.glass_agent;
    if (!raw) return;
    const cfg = JSON.parse(raw);
    if (cfg.domain !== "vet") return;
    const rules = Array.isArray(cfg.rules) && cfg.rules.length ? cfg.rules : state.agent.rules;
    state.agent = { ...state.agent, ...cfg, rules };
    if (state.agent.name === "Vita" || state.agent.name === "Oda") state.agent.name = "Jairzinho";
    if (/Clínica Vita/.test(state.agent.greeting || "") || state.agent.greeting === "Oi, aqui é o Jairzinho, do Studio de Cássio. Como posso te ajudar hoje?") {
      state.agent.greeting = "Oi, aqui é o Jairzinho, do Studio de Cássio, na Bahia. Como posso te ajudar hoje?";
    }
    if (/Clínica Vita/.test(state.agent.instructions || "")) {
      state.agent.instructions = state.agent.instructions.replace(/a Clínica Vita/g, "o Studio de Cássio").replace(/Clínica Vita/g, "Studio de Cássio");
    }
    if (state.agent.role === "Atendente da clínica") state.agent.role = "Atendente do studio";
  } catch {}
}
function saveAgent() {
  try { localStorage.glass_agent = JSON.stringify(state.agent); } catch {}
}
function saveEvoConfig() {
  try {
    localStorage.glass_evo = JSON.stringify({
      url: state.evo.url,
      instance: state.evo.instance,
      key: state.evo.key,
    });
  } catch {}
}
function evoConfigured() {
  return !!(state.evo.url && state.evo.instance && state.evo.key);
}
function peopleList() {
  const src = state.evo.live && state.evo.contacts.length ? state.evo.contacts : DEMO_EVO_CONTACTS.map((c) => normalizeEvoContact(c));
  return src.filter((c) => !c.isGroup);
}
async function fetchEvolutionContacts() {
  if (!evoConfigured()) {
    state.evo.live = false;
    state.evo.error = "";
    return;
  }
  const base = state.evo.url.replace(/\/$/, "");
  const inst = encodeURIComponent(state.evo.instance);
  state.evo.loading = true;
  state.evo.error = "";
  render();
  try {
    const headers = { apikey: state.evo.key, "Content-Type": "application/json" };
    let res = await fetch(`${base}/chat/findContacts/${inst}`, {
      method: "POST",
      headers,
      body: JSON.stringify({ where: {} }),
    });
    if (res.status === 404 || res.status === 405) {
      res = await fetch(`${base}/chat/findContacts/${inst}`, { headers });
    }
    if (!res.ok) throw new Error(`Evolution ${res.status}`);
    const data = await res.json();
    const rows = Array.isArray(data) ? data : data?.contacts || data?.data || [];
    state.evo.contacts = rows.map((row, i) => normalizeEvoContact(row, i));
    state.evo.live = true;
    toast(`${state.evo.contacts.filter((c) => !c.isGroup).length} contatos da Evolution.`);
  } catch (err) {
    state.evo.live = false;
    state.evo.error = "Não deu para buscar na Evolution. Usando a lista local.";
    toast("Evolution indisponível. Lista local.");
  } finally {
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
    ["/chat", "inbox", "Chat", "2"],
    ["/agente", "agent", "Agente"],
    ["/calendar", "cal", "Agenda"],
    ["/tasks", "check", "Tarefas"],
    "Studio",
    ["/contacts", "contacts", "Contatos", String(peopleList().length)],
    ["/companies", "companies", "Empresas"],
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
    ["/tasks", "check", "Tarefas"],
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
  return `<div class="tools">
    ${btn(`${ico("search")}Buscar<kbd class="g-kbd">⌘K</kbd>`, "glass g-glass g-md", 'data-act="search"')}
  </div>`;
}

function pageToday() {
  const waiting = WA.filter((t) => t.status === "humano" || t.unread);
  const ev = CAL_EVENTS[state.calDay] || [];
  const rulesOn = (state.agent.rules || []).filter((r) => r.on).length;
  return `<header class="head home-head">
    <h1>${greet()}, Vinícius</h1>
    ${face("vinicius", 44)}
  </header>
  <div class="grid">
    <section class="glass glass-light g-card day">
      <header class="g-card-top"><h3>Agenda de hoje</h3><a class="more" href="#/calendar">${todayLabel()}${ico("chev")}</a></header>
      <ol>
        ${ev.map((row, i) => `<li data-done="${state.dayDone[i]}" data-next="${!state.dayDone[i] && state.dayDone.slice(0, i).every(Boolean)}">
          <time>${row.t}</time>
          <button type="button" class="day-main" data-act="write" data-id="${row.chat || "ines"}">${face(row.face, 52)}<span><b>${row.title}</b><small>${row.sub}</small></span></button>
          <button type="button" class="tick" aria-pressed="${state.dayDone[i]}" aria-label="${row.title}: feito" data-act="tick" data-i="${i}">${ico("check")}</button>
        </li>`).join("")}
      </ol>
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
    <section class="glass glass-light g-card todo">
      <header class="g-card-top"><h3>Tarefas de hoje</h3><span class="soft"><a class="more" href="#/tasks">Todas as ${TASKS.length + state.extraTodos.length}${ico("chev")}</a></span></header>
      <div>
        ${state.todos.map((x, i) => `<label class="g-check" data-strike="true">
          <input type="checkbox" ${x.on ? "checked" : ""} data-act="todo" data-i="${i}">
          <span class="g-box">${ico("check")}</span>
          <span class="g-check-text">${esc(x.t)}</span>
        </label>`).join("")}
      </div>
      <form class="todo-add" data-act="add-todo">${ico("plus")}<input aria-label="Adicionar uma tarefa" placeholder="Adicionar uma tarefa" name="task"></form>
    </section>
  </div>`;
}

function pageWhatsApp() {
  const threadId = chatThreadId();
  const open = threadId ? WA.find((t) => t.id === threadId || t.jid === threadId) : null;
  if (open) state.wa.chat = open.id;
  const live = state.wa.on;
  const waiting = WA.filter((t) => t.status === "humano" || t.unread).length;

  if (!open) {
    return `<header class="head"><div>
      <h1>Chat</h1>
      <p>${live ? `Sessão ligada · ${waiting} ${waiting === 1 ? "conversa pede" : "conversas pedem"} atenção.` : "Sessão pausada."}</p>
    </div></header>
    <section class="glass glass-light g-card wa-list">
      ${WA.map((t) => `<button type="button" class="thread" data-act="wa-thread" data-id="${t.id}">
        ${evoPortrait({ face: t.face, profilePicUrl: t.pic, pushName: t.name }, 48)}
        <span><b>${esc(t.name)}</b><small>${esc(t.preview)}</small></span>
        <span class="thread-end"><small>${esc(t.when)}</small>
          <i class="wa-pill" data-kind="${t.status}">${t.status === "humano" ? "humano" : "agente"}</i>
        </span>
      </button>`).join("")}
    </section>`;
  }

  return `<header class="head chat-head">
    <button type="button" class="g-round chat-back" aria-label="Voltar" data-act="wa-back">${ico("chevL")}</button>
    <div>
      <h1>${esc(open.name)}</h1>
      <p>${esc(open.phone)}</p>
    </div>
  </header>
  <div class="chat-acts">
    <label class="chat-bool">
      <span>Sessão</span>
      <input type="checkbox" class="g-switch" data-act="wa-toggle" ${live ? "checked" : ""} aria-label="Sessão ligada">
    </label>
    <label class="chat-bool">
      <span>Assumir</span>
      <input type="checkbox" class="g-switch" data-act="wa-human" ${state.wa.human || open.status === "humano" ? "checked" : ""} aria-label="Assumir conversa">
    </label>
  </div>
  <div class="glass chat chat-full">
    <ul class="bubbles">${open.msgs.map((m) => {
      const me = m.who === "me" || m.who === "agent";
      const tag = m.who === "agent" ? `<small>${esc(state.agent.name)}</small>` : m.who === "me" ? "<small>Você</small>" : "";
      return `<li data-me="${me}" data-who="${m.who}">${tag}<p>${m.t}</p></li>`;
    }).join("")}</ul>
    <div class="hints">
      ${["Enviar dieta", "Agendar consulta", "Passar plano"].map((h) => `<button type="button" data-act="wa-hint" data-t="${h}">${h}</button>`).join("")}
    </div>
    <footer><form data-act="wa-send" data-id="${open.id}">${ico("plus")}<input placeholder="${state.wa.human || !live || !state.agent.on ? "Escrever no WhatsApp" : esc(state.agent.name) + " está respondendo…"}" name="msg">${btn("Enviar", "g-primary g-sm")}</form></footer>
  </div>`;
}

function pageCalendar() {
  const ev = CAL_EVENTS[state.calDay] || [];
  const day = WEEK[state.calDay];
  const names = ["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
  return `<header class="head"><div>
    <h1>Agenda</h1>
    <p>7 horários nesta semana.</p>
  </div></header>
  <div class="agenda">
    <div class="g-x g-week" role="group" aria-label="Dia">
      <div class="g-date-top">
        <button type="button" class="g-round" aria-label="Semana anterior">${ico("chevL")}</button>
        <b aria-live="polite">${names[state.calDay]} ${day.n} de dezembro</b>
        <button type="button" class="g-round" aria-label="Próxima semana">${ico("chev")}</button>
      </div>
      <div class="g-week-row">
        <div class="g-week-days">
          ${WEEK.map((d, i) => `<button type="button" data-on="${i === state.calDay}" aria-pressed="${i === state.calDay}" data-act="cal-day" data-i="${i}" style="--n:${i}">
            <small>${d.d}</small><b>${d.n}</b><span>${Array.from({ length: d.dots }).map(() => "<i></i>").join("")}</span>
          </button>`).join("")}
        </div>
      </div>
    </div>
    ${ev.map((e) => `<button type="button" class="agenda-row g-rise">
      <time>${e.t}</time>
      <img class="thumb" alt="" src="${e.img}" style="width:65px;height:52px">
      <span><b>${e.title}</b><small>${e.sub}</small></span>
      <span title="${e.who}" class="owner">${face(e.face, 30)}<span class="g-sr">${e.who}</span></span>
    </button>`).join("")}
    ${ev.length ? "" : '<p class="empty">Nada marcado.</p>'}
    ${btn(`${ico("plus")}Marcar um horário`, "g-quiet g-md on-well")}
  </div>`;
}

function pageTasks() {
  const groups = ["Hoje", "Esta semana", "Depois"];
  return `<header class="head"><div>
    <h1>Tarefas</h1>
    <p>8 a fazer, 2 delas hoje.</p>
  </div>
  <div class="head-tools">
    <div role="radiogroup" aria-label="Agrupar por" class="g-seg">
      ${["Dia", "Canal", "Pessoa"].map((n, i) => `<label data-on="${state.taskBy === i}"><input type="radio" name="by" ${state.taskBy === i ? "checked" : ""} data-act="task-by" data-i="${i}">${n}</label>`).join("")}
    </div>
  </div></header>
  <form class="glass glass-light quick" data-act="add-task">${ico("plus")}
    <input aria-label="Nova tarefa" placeholder="Nova tarefa" name="task">
    <div role="radiogroup" aria-label="Quando" class="g-seg">
      ${["Hoje", "Amanhã", "Depois"].map((n, i) => `<label data-on="${i === 0}"><input type="radio" name="when" ${i === 0 ? "checked" : ""}>${n}</label>`).join("")}
    </div>
    ${btn("Adicionar", "g-primary g-sm", "disabled")}
  </form>
  <div class="task-groups" data-by="Dia">
    ${groups.map((g, gi) => {
      const items = TASKS.filter((t) => t.g === g);
      return `<section class="glass glass-light g-card task-group g-rise" style="animation-delay:${gi * 50}ms">
        <header class="task-head"><h2>${g}</h2><small class="g-tick">${items.length}</small></header>
        <ul>${items.map((t) => `<li class="task">
          <label class="g-check" data-strike="true"><input type="checkbox"><span class="g-box">${ico("check")}</span><span class="g-check-text">${t.t}${t.sub ? `<small>${t.sub}</small>` : ""}</span></label>
          <button type="button" class="due" data-late="false">${t.due}</button>
        </li>`).join("")}</ul>
      </section>`;
    }).join("")}
  </div>
  <section class="done"><button type="button" aria-expanded="false">${ico("chev")}1 feita</button></section>`;
}

function pageContacts() {
  const all = peopleList();
  const q = state.peopleQ.trim().toLowerCase();
  const list = all.filter((c) => {
    const blob = `${c.pushName} ${c.phone} ${c.remoteJid}`.toLowerCase();
    return !q || blob.includes(q);
  });
  const src = state.evo.live ? "Evolution" : "lista local";
  return `<header class="head"><div>
    <h1>Contatos</h1>
    <p>${state.evo.loading ? "Buscando na Evolution…" : `${all.length} contatos da ${src}.`}</p>
  </div>
  <div class="head-tools">
    ${btn(state.evo.loading ? "Buscando…" : "Atualizar", "g-quiet g-sm on-well", `data-act="evo-sync"${state.evo.loading ? " disabled" : ""}`)}
  </div></header>
  ${state.evo.error ? `<p class="evo-err">${esc(state.evo.error)}</p>` : ""}
  <div class="g-field g-search people-search">${ico("search")}<input aria-label="Buscar contatos" placeholder="Nome ou número" type="search" value="${esc(state.peopleQ)}" data-act="search-contacts"></div>
  <section class="glass glass-light g-card people-card">
    ${list.length ? `<ul class="people">${list.map((c) => `<li>
      <button type="button" class="person-row" data-act="open-contact" data-jid="${esc(c.remoteJid)}" data-slug="${esc(c.slug)}">
        ${evoPortrait(c, 46)}
        <span><b>${esc(c.pushName)}</b><small>${esc(c.phone || c.remoteJid)}</small></span>
        <span class="person-end">
          <i class="wa-pill" data-kind="${c.isMyContact ? "agente" : "humano"}">${c.isMyContact ? "salvo" : "WhatsApp"}</i>
          ${ico("inbox")}
        </span>
      </button>
    </li>`).join("")}</ul>` : `<p class="empty">Nenhum contato com esse filtro.</p>`}
  </section>`;
}

function simplePage(title, line, rows) {
  return `<header class="head"><div><h1>${title}</h1><p>${line}</p></div></header>
    <section class="glass glass-light g-card">
      <ul class="plain">${rows.map((r) => `<li>${r.img ? `<img class="thumb" alt="" src="${r.img}" style="width:52px;height:52px">` : face(r.face, 46)}<span><b>${r.b}</b><small>${r.s}</small></span><b>${r.end || ""}</b></li>`).join("")}</ul>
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
        <p class="soft">Os contatos vêm de <code>POST /chat/findContacts/{instância}</code>.</p>
        <form class="evo-form" data-act="evo-save">
          <div class="g-field"><input name="url" placeholder=" " value="${esc(state.evo.url)}"><label>URL da Evolution</label></div>
          <div class="g-field"><input name="instance" placeholder=" " value="${esc(state.evo.instance)}"><label>Instância</label></div>
          <div class="g-field"><input name="key" type="password" placeholder=" " value="${esc(state.evo.key)}" autocomplete="off"><label>API key</label></div>
          ${btn("Salvar e buscar contatos", "g-primary g-sm")}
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
    ["/tasks", "check", "Tarefas"],
    ["/contacts", "contacts", "Contatos"],
    ["/companies", "companies", "Empresas"],
    ["/reports", "reports", "Relatórios"],
    ["/settings", "settings", "Ajustes"],
  ];
  const dark = document.documentElement.dataset.theme !== "light";
  return `<dialog class="glass g-modal g-sheet" aria-label="Mais" open>
    <div class="g-modal-in">
      <div class="g-grab"><i></i><h2>Mais</h2></div>
      <div class="more-grid">
        ${tiles.map(([href, icon, label]) => `<a data-on="${cur === href}" href="#${href}">${ico(icon)}${label}</a>`).join("")}
        <button type="button" data-act="search">${ico("search")}Buscar</button>
        <a href="#/sign-in">${ico("lock")}Sair</a>
      </div>
      <div class="more-dark"><b>Modo escuro</b>${sky(dark)}</div>
      ${btn("Pronto", "g-primary g-md g-wide g-sheet-done", 'data-act="more-close"')}
    </div>
  </dialog>`;
}

function viewFor(p) {
  if (p === "/" || p === "") return pageToday();
  if (isChat(p)) return pageWhatsApp();
  if (p.startsWith("/agente")) return pageAgent();
  if (p.startsWith("/calendar")) return pageCalendar();
  if (p.startsWith("/tasks")) return pageTasks();
  if (p.startsWith("/settings")) return pageSettings();
  if (p.startsWith("/contacts")) return pageContacts();
  if (p.startsWith("/companies")) return simplePage("Empresas", "Labs, pet shops e ração.", [
    { face: "viktor", b: "Labvet Bahia", s: "Exames e painel nutricional · Salvador", end: "Laboratório" },
    { face: "marco", b: "Agropecuária Itapuã", s: "Ração terapêutica e amostras", end: "Pet shop" },
  ]);
  if (p.startsWith("/reports")) return pageReports();
  if (p.startsWith("/sign-in")) return `<header class="head"><div><h1>Studio de Cássio</h1><p>Você ainda está no demo.</p></div></header>
    <section class="glass glass-light g-card">${btn("Voltar para Hoje", "g-primary g-md", 'data-act="home"')}</section>`;
  return `<header class="head"><div><h1>Não encontrado</h1></div></header>`;
}

function render() {
  const p = path();
  const app = document.getElementById("app");
  app.innerHTML = `${side(p)}${tools()}<div class="main"><main>${viewFor(p)}</main></div>${phone(p)}${state.more ? moreSheet(p) : ""}`;
  requestAnimationFrame(() => requestAnimationFrame(placeSlides));
  setTimeout(placeSlides, 60);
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
  });
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.glass_theme = dark ? "dark" : "light"; } catch {}
  paintScene();
}

function onClick(e) {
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
  if (act === "tick") { state.dayDone[+el.dataset.i] = !state.dayDone[+el.dataset.i]; render(); }
  if (act === "todo") { state.todos[+el.dataset.i].on = el.checked; }
  if (act === "write") {
    const id = el.dataset.id;
    state.wa.chat = WA.some((t) => t.id === id) ? id : "ines";
    go(`/chat/${state.wa.chat}`);
  }
  if (act === "cal-day") { state.calDay = +el.dataset.i; render(); }
  if (act === "task-by") { state.taskBy = +el.dataset.i; render(); }
  if (act === "search") toast("A busca está pronta. Experimente ⌘K.");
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
    const t = WA.find((x) => x.id === state.wa.chat);
    if (t) t.status = state.wa.human ? "humano" : "agente";
    toast(state.wa.human ? "Você assumiu a conversa." : "O agente voltou a atender.");
    render();
  }
  if (act === "wa-thread") {
    state.wa.chat = el.dataset.id;
    go(`/chat/${el.dataset.id}`);
  }
  if (act === "wa-back") go("/chat");
  if (act === "evo-sync") {
    if (!evoConfigured()) {
      toast("Conecte a Evolution em Ajustes.");
      go("/settings");
      return;
    }
    fetchEvolutionContacts();
  }
  if (act === "open-contact") {
    const jid = el.dataset.jid;
    const slug = el.dataset.slug;
    let t = WA.find((x) => x.jid === jid || x.id === slug);
    if (!t) {
      const c = peopleList().find((x) => x.remoteJid === jid);
      t = {
        id: slug || jidDigits(jid),
        jid,
        name: c?.pushName || jidToPhone(jid),
        face: c?.face || "",
        pic: c?.profilePicUrl || "",
        phone: c?.phone || jidToPhone(jid),
        status: "agente",
        unread: false,
        when: "agora",
        preview: "Nova conversa",
        msgs: [],
      };
      WA.unshift(t);
    }
    state.wa.chat = t.id;
    go(`/chat/${t.id}`);
  }
  if (act === "wa-hint") {
    const t = WA.find((x) => x.id === state.wa.chat);
    if (!t) return;
    const replies = {
      "Enviar dieta": "Mandei o cardápio da Luna: transição em 7 dias, 40 g de manhã e 35 g à noite. O Vinícius confirma se o peso mudou.",
      "Agendar consulta": "Posso te receber amanhã às 16:30 no studio em Pituba, ou quinta de manhã em Lauro de Freitas.",
      "Passar plano": "O plano nutricional do Max está em R$ 480, com retorno em 21 dias. Quer que eu envie o PDF?",
    };
    const asAgent = state.agent.on && !state.wa.human;
    t.msgs.push({ who: asAgent ? "agent" : "me", t: replies[el.dataset.t] || el.dataset.t });
    t.preview = (asAgent ? state.agent.name + ": " : "Você: ") + t.msgs[t.msgs.length - 1].t;
    t.unread = false;
    render();
  }
}

function onSubmit(e) {
  const form = e.target.closest("form[data-act]");
  if (!form) return;
  e.preventDefault();
  if (form.dataset.act === "add-todo") {
    const v = form.task.value.trim();
    if (!v) return;
    state.todos.push({ t: v, on: false });
    render();
  }
  if (form.dataset.act === "wa-send") {
    const v = form.msg.value.trim();
    if (!v) return;
    const t = WA.find((x) => x.id === form.dataset.id);
    const asAgent = state.agent.on && state.wa.on && !state.wa.human;
    t.msgs.push({ who: asAgent ? "agent" : "me", t: v });
    t.preview = (asAgent ? state.agent.name + ": " : "Você: ") + v;
    t.unread = false;
    render();
  }
  if (form.dataset.act === "add-task") {
    const v = form.task.value.trim();
    if (!v) return;
    TASKS.unshift({ t: v, sub: "", who: "Vinícius", face: "vinicius", due: "Hoje", g: "Hoje" });
    render();
  }
  if (form.dataset.act === "evo-save") {
    state.evo.url = (form.url.value || "").trim();
    state.evo.instance = (form.instance.value || "").trim();
    state.evo.key = (form.key.value || "").trim();
    saveEvoConfig();
    if (!evoConfigured()) {
      toast("Preencha URL, instância e API key.");
      render();
      return;
    }
    fetchEvolutionContacts();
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
  if (e.target.dataset.act === "search-contacts") {
    state.peopleQ = e.target.value;
    const caret = e.target.selectionStart;
    render();
    const n = document.querySelector("[data-act=search-contacts]");
    if (n) { n.focus(); n.setSelectionRange(caret, caret); }
  }
}

function toast(text) {
  const box = document.querySelector(".g-toasts");
  const el = document.createElement("div");
  el.className = "glass g-toast";
  el.innerHTML = `<span class="g-toast-icon">${ico("check")}</span><b>${text}</b>`;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2400);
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
  loadEvoConfig();
  loadAgent();
  paintScene();
  addEventListener("resize", () => { paintScene(); placeSlides(); });
  addEventListener("hashchange", render);
  document.addEventListener("click", onClick);
  document.addEventListener("submit", onSubmit);
  document.addEventListener("input", onInput);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toast("A busca está pronta.");
    }
  });
  render();
  if (evoConfigured()) fetchEvolutionContacts();
  setTimeout(() => {
    document.getElementById("boot").hidden = true;
    document.getElementById("app").hidden = false;
    paintScene();
  }, 900);
}

boot();
