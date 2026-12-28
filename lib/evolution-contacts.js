const BLOCKED = /status@broadcast$|@g\.us$|@newsletter$|@broadcast$/i;

export class EvoError extends Error {
  constructor(message, status = 502, detail = "") {
    super(message);
    this.status = status;
    this.detail = detail;
  }
}

export function cleanEvoUrl(url) {
  let u = String(url || "").trim();
  if (!u) return "";
  if (!/^https?:\/\//i.test(u)) u = `https://${u}`;
  u = u.replace(/\/+$/, "").replace(/\/manager$/i, "");
  return u;
}

function assertHttpUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new EvoError("URL da Evolution inválida.", 400);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new EvoError("A URL precisa começar com http:// ou https://.", 400);
  }
  return parsed;
}

function extractRows(data) {
  if (Array.isArray(data)) return data;
  if (!data || typeof data !== "object") return [];
  if (Array.isArray(data.messages?.records)) return data.messages.records;
  if (Array.isArray(data.records)) return data.records;
  for (const key of ["contacts", "chats", "data", "response", "items", "messages"]) {
    if (Array.isArray(data[key])) return data[key];
  }
  return [];
}

function messageFromBody(json, fallback) {
  if (!json) return fallback;
  if (typeof json === "string") return json;
  const m = json.message || json.error || json.response?.message;
  if (Array.isArray(m)) return m.map(String).join(" ");
  if (typeof m === "string" && m.trim()) return m;
  if (typeof json.response === "string") return json.response;
  return fallback;
}

async function evoFetch(base, path, key, { method = "POST", body } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(`${base}${path}`, {
      method,
      headers: {
        apikey: key,
        "Content-Type": "application/json",
      },
      body: method === "GET" ? undefined : JSON.stringify(body ?? { where: {} }),
      signal: ctrl.signal,
    });
    const text = await res.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = { raw: text.slice(0, 400) };
    }
    return { ok: res.ok, status: res.status, json, text };
  } catch (err) {
    if (err?.name === "AbortError") {
      throw new EvoError("A Evolution demorou demais para responder.", 504);
    }
    throw new EvoError(
      "Não alcançou a Evolution. Confira a URL e se o servidor está no ar.",
      502,
      String(err?.message || err)
    );
  } finally {
    clearTimeout(timer);
  }
}

function throwAuth(res) {
  if (res.status === 401 || res.status === 403) {
    throw new EvoError("API key recusada pela Evolution.", res.status, messageFromBody(res.json, ""));
  }
}

async function pullList(base, instance, key, kind) {
  const inst = encodeURIComponent(instance);
  const path = kind === "chats"
    ? `/chat/findChats/${inst}`
    : `/chat/findContacts/${inst}`;
  const bodies = kind === "chats"
    ? [{ where: {} }]
    : [{ where: {} }];
  let last = null;
  for (const body of bodies) {
    const res = await evoFetch(base, path, key, { method: "POST", body });
    last = res;
    throwAuth(res);
    if (res.ok) return extractRows(res.json);
    if (res.status === 404 || res.status === 405) {
      const getRes = await evoFetch(base, path, key, { method: "GET" });
      throwAuth(getRes);
      if (getRes.ok) return extractRows(getRes.json);
      last = getRes;
    }
  }
  throw new EvoError(
    messageFromBody(last?.json, `Evolution ${last?.status || ""}`.trim()),
    last?.status || 502,
    last?.text?.slice(0, 400) || ""
  );
}

function isLidJid(jid) {
  return /@lid$/i.test(String(jid || ""));
}
function isPnJid(jid) {
  return /@s\.whatsapp\.net$/i.test(String(jid || ""));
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
    keys.add(`tel:${withCc}`);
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
  if (d.length < 10) {
    const jid = String(row?.pnJid || "");
    if (jid) d = bareUser(jid).replace(/\D/g, "");
  }
  if (!name || name.length < 4 || d.length < 10) return "";
  const withCc = d.startsWith("55") ? d : `55${d}`;
  const compact = withCc.length === 13 ? withCc.slice(0, 4) + withCc.slice(5) : withCc;
  return `np:${name}|${compact}`;
}
function identityKeys(row) {
  const keys = [];
  for (const raw of [row?.remoteJid, row?.pnJid, row?.lid]) {
    const s = String(raw || "").trim().toLowerCase();
    if (!s) continue;
    keys.push(s);
    if (!isLidJid(s) && !s.endsWith("@g.us")) {
      keys.push(...telKeys(bareUser(s).replace(/\D/g, "")));
    }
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
    const jid = String(row?.pnJid || row?.remoteJid || "");
    if (jid && !isLidJid(jid) && !jid.endsWith("@g.us")) d = bareUser(jid).replace(/\D/g, "");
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
    } else if (buckets.size === 0) {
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
function mergePersonRow(a, b) {
  const keep = isPnJid(b.remoteJid) && !isPnJid(a.remoteJid) ? b : a;
  const drop = keep === a ? b : a;
  const remoteJid = keep.remoteJid;
  const newer = (keep.updatedAt || 0) >= (drop.updatedAt || 0);
  return {
    ...drop,
    ...keep,
    remoteJid,
    pushName: nicerName(keep.pushName, drop.pushName),
    profilePicUrl: keep.profilePicUrl || drop.profilePicUrl || "",
    phone: keep.phone || drop.phone || "",
    pnJid: keep.pnJid || drop.pnJid || (isPnJid(remoteJid) ? remoteJid : ""),
    lid: keep.lid || drop.lid || (isLidJid(drop.remoteJid) ? drop.remoteJid : ""),
    isMyContact: !!(keep.isMyContact || drop.isMyContact),
    unreadCount: Math.max(Number(keep.unreadCount) || 0, Number(drop.unreadCount) || 0),
    updatedAt: Math.max(keep.updatedAt || 0, drop.updatedAt || 0),
    preview: newer ? (keep.preview || drop.preview) : (drop.preview || keep.preview),
    fromMe: newer ? keep.fromMe : drop.fromMe,
  };
}
function uniqueByPerson(rows) {
  const out = [];
  const idx = new Map();
  for (const row of rows) {
    const keys = identityKeys(row);
    let found = -1;
    for (const k of keys) {
      if (idx.has(k)) { found = idx.get(k); break; }
    }
    if (found < 0) {
      out.push(row);
      found = out.length - 1;
    } else {
      out[found] = mergePersonRow(out[found], row);
    }
    for (const k of identityKeys(out[found])) idx.set(k, found);
  }
  return out;
}
function bareUser(jid) {
  return String(jid || "").split("@")[0].split(":")[0];
}
function looksLikePhoneDigits(d) {
  if (!d) return false;
  if (d.startsWith("55")) return d.length === 12 || d.length === 13;
  return d.length >= 10 && d.length <= 13;
}
function formatPhoneDigits(d) {
  if (d.startsWith("55") && d.length >= 12) {
    const ddd = d.slice(2, 4);
    const rest = d.slice(4);
    if (rest.length === 9) return `+55 ${ddd} ${rest.slice(0, 5)}-${rest.slice(5)}`;
    if (rest.length === 8) return `+55 ${ddd} ${rest.slice(0, 4)}-${rest.slice(4)}`;
  }
  return d ? `+${d}` : "";
}
function phoneFromValue(v) {
  const raw = String(v || "").trim();
  if (!raw || isLidJid(raw) || BLOCKED.test(raw)) return "";
  const d = (isPnJid(raw) ? bareUser(raw) : raw).replace(/\D/g, "");
  return looksLikePhoneDigits(d) ? formatPhoneDigits(d) : "";
}
function pnJidFromValue(v) {
  const raw = String(v || "").trim();
  if (!raw || isLidJid(raw) || BLOCKED.test(raw)) return "";
  if (isPnJid(raw)) return `${bareUser(raw).replace(/\D/g, "")}@s.whatsapp.net`;
  const d = raw.replace(/\D/g, "");
  return looksLikePhoneDigits(d) ? `${d}@s.whatsapp.net` : "";
}
function asObj(v) {
  if (!v) return null;
  if (typeof v === "object") return v;
  if (typeof v === "string") {
    try { return JSON.parse(v); } catch { return null; }
  }
  return null;
}
function pickPhoneFields(row) {
  const last = asObj(row?.lastMessage) || asObj(row?.last_message) || {};
  const key = asObj(last.key) || asObj(row?.key) || {};
  const contact = asObj(row?.contact) || {};
  const cands = [
    row?.remoteJidAlt, row?.senderPn, row?.senderPN, row?.pnJid, row?.pn,
    row?.number, row?.phone, row?.owner, row?.wuid,
    key.remoteJidAlt, key.senderPn, key.senderPN, key.participantAlt,
    contact.remoteJid, contact.remoteJidAlt, contact.number, contact.pn, contact.phone,
    isPnJid(row?.remoteJid) ? row.remoteJid : "",
    isPnJid(key.remoteJid) ? key.remoteJid : "",
  ];
  let phone = "";
  let pnJid = "";
  for (const c of cands) {
    if (!phone) phone = phoneFromValue(c);
    if (!pnJid) pnJid = pnJidFromValue(c);
    if (phone && pnJid) break;
  }
  const lid = isLidJid(row?.remoteJid) ? String(row.remoteJid) : (isLidJid(row?.lid) ? String(row.lid) : "");
  return { phone, pnJid, lid };
}

function asContact(row) {
  if (!row || typeof row !== "object") return null;
  const remoteJid = String(row.remoteJid || row.id || row.jid || row.wid || "").trim();
  if (!remoteJid || BLOCKED.test(remoteJid)) return null;
  const isGroup = !!(row.isGroup || remoteJid.endsWith("@g.us"));
  if (isGroup) return null;
  const ids = pickPhoneFields(row);
  return {
    remoteJid,
    pushName: row.pushName || row.name || row.notify || row.verifiedName || "",
    profilePicUrl: row.profilePicUrl || row.profilePictureUrl || row.imgUrl || "",
    isGroup: false,
    isWAContact: row.isWAContact !== false,
    isMyContact: !!(row.isMyContact || row.isSaved),
    instance: row.instance || row.instanceName || "",
    phone: ids.phone,
    pnJid: ids.pnJid,
    lid: ids.lid,
  };
}

async function connectionState(base, instance, key) {
  try {
    const inst = encodeURIComponent(instance);
    const res = await evoFetch(base, `/instance/connectionState/${inst}`, key, { method: "GET" });
    if (!res.ok) return "";
    return res.json?.instance?.state || res.json?.state || "";
  } catch {
    return "";
  }
}

export async function fetchEvolutionContacts({ url, instance, key }) {
  const base = cleanEvoUrl(url);
  const inst = String(instance || "").trim();
  const apikey = String(key || "").trim();
  if (!base || !inst || !apikey) {
    throw new EvoError("Preencha URL, instância e API key.", 400);
  }
  assertHttpUrl(base);

  let via = "findContacts";
  let rows = [];
  try {
    rows = await pullList(base, inst, apikey, "contacts");
  } catch (err) {
    if (err instanceof EvoError && (err.status === 401 || err.status === 403 || err.status === 400 || err.status === 504)) throw err;
    via = "findChats";
    rows = await pullList(base, inst, apikey, "chats");
  }

  const contacts = uniqueByPerson(rows.map(asContact).filter(Boolean))
    .sort((a, b) => (a.pushName || a.remoteJid).localeCompare(b.pushName || b.remoteJid, "pt-BR"));

  let connection = "";
  try {
    connection = await Promise.race([
      connectionState(base, inst, apikey),
      new Promise((resolve) => setTimeout(() => resolve(""), 2500)),
    ]);
  } catch {}
  return { contacts, via, connection, count: contacts.length };
}

export function extractWaText(msg) {
  if (!msg) return "";
  if (typeof msg === "string") return msg;
  const m = msg.message && typeof msg.message === "object" ? msg.message : msg;
  if (typeof m === "string") return m;
  return m.conversation
    || m.extendedTextMessage?.text
    || m.imageMessage?.caption
    || m.videoMessage?.caption
    || m.documentMessage?.caption
    || m.buttonsResponseMessage?.selectedDisplayText
    || m.listResponseMessage?.title
    || m.templateButtonReplyMessage?.selectedDisplayText
    || (m.imageMessage ? "Foto" : "")
    || (m.videoMessage ? "Vídeo" : "")
    || (m.audioMessage ? "Áudio" : "")
    || (m.stickerMessage ? "Figurinha" : "")
    || (m.documentMessage ? "Documento" : "")
    || (m.contactMessage ? "Contato" : "")
    || (m.locationMessage ? "Localização" : "")
    || "";
}

function tsMs(v) {
  if (v == null || v === "") return 0;
  if (typeof v === "object" && v.low != null) return tsMs(v.low);
  const n = Number(v);
  if (Number.isFinite(n) && n > 0) return n < 1e12 ? n * 1000 : n;
  const p = Date.parse(String(v));
  return Number.isFinite(p) ? p : 0;
}

function asChat(row) {
  if (!row || typeof row !== "object") return null;
  const remoteJid = String(row.remoteJid || row.id || row.jid || row.wid || "").trim();
  if (!remoteJid || BLOCKED.test(remoteJid)) return null;
  const last = row.lastMessage || row.last_message || null;
  const fromMe = !!(last?.key?.fromMe || last?.fromMe);
  const preview = extractWaText(last) || extractWaText(row);
  const updatedAt = tsMs(
    last?.messageTimestamp
    || last?.messageTimestampInt
    || row.updatedAt
    || row.conversationTimestamp
    || row.lastMsgTimestamp
  );
  const ids = pickPhoneFields(row);
  return {
    remoteJid,
    pushName: row.pushName || row.name || row.notify || "",
    profilePicUrl: row.profilePicUrl || row.profilePictureUrl || row.imgUrl || "",
    preview,
    fromMe,
    unreadCount: Array.isArray(row.unreadMessages)
      ? row.unreadMessages.length
      : (Number(row.unreadCount ?? row.unread ?? 0) || 0),
    updatedAt,
    phone: ids.phone,
    pnJid: ids.pnJid,
    lid: ids.lid,
  };
}

export async function fetchEvolutionChats({ url, instance, key }) {
  const base = cleanEvoUrl(url);
  const inst = String(instance || "").trim();
  const apikey = String(key || "").trim();
  if (!base || !inst || !apikey) {
    throw new EvoError("Preencha URL, instância e API key.", 400);
  }
  assertHttpUrl(base);
  const rows = await pullList(base, inst, apikey, "chats");
  const chats = uniqueByPerson(rows.map(asChat).filter(Boolean))
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  return { chats, count: chats.length };
}

export async function fetchEvolutionMessages({ url, instance, key, remoteJid }) {
  const base = cleanEvoUrl(url);
  const instName = String(instance || "").trim();
  const apikey = String(key || "").trim();
  const jid = String(remoteJid || "").trim();
  if (!base || !instName || !apikey || !jid) {
    throw new EvoError("Falta URL, instância, API key ou conversa.", 400);
  }
  assertHttpUrl(base);
  const inst = encodeURIComponent(instName);
  const bodies = [
    { where: { key: { remoteJid: jid } } },
    { where: { remoteJid: jid } },
  ];
  let rows = [];
  let last = null;
  for (const body of bodies) {
    const res = await evoFetch(base, `/chat/findMessages/${inst}`, apikey, { method: "POST", body });
    last = res;
    throwAuth(res);
    if (res.ok) {
      rows = extractRows(res.json);
      break;
    }
  }
  if (!rows.length && last && !last.ok) {
    throw new EvoError(messageFromBody(last.json, `Evolution ${last.status}`), last.status);
  }
  const seen = new Set();
  const messages = [];
  for (const row of rows) {
    const key = row.key || {};
    const id = String(key.id || row.id || "");
    const at = tsMs(row.messageTimestamp || row.timestamp || row.createdAt);
    const t = extractWaText(row);
    const stamp = id || `${at}:${!!key.fromMe}:${t}`;
    if (seen.has(stamp)) continue;
    seen.add(stamp);
    const inner = row.message && typeof row.message === "object" ? row.message : row;
    const kind = inner.imageMessage || row.messageType === "imageMessage" ? "image"
      : inner.stickerMessage || row.messageType === "stickerMessage" ? "sticker"
      : inner.audioMessage || row.messageType === "audioMessage" ? "audio"
      : inner.videoMessage || row.messageType === "videoMessage" ? "video"
      : inner.documentMessage || row.messageType === "documentMessage" ? "document"
      : "text";
    const media = inner.imageMessage || inner.stickerMessage || inner.audioMessage || inner.videoMessage || inner.documentMessage || {};
    const placeholders = new Set(["Foto", "Áudio", "Vídeo", "Figurinha", "Documento"]);
    messages.push({
      id: id || stamp,
      fromMe: !!key.fromMe,
      t: placeholders.has(t) ? (media.caption || "") : t,
      at,
      kind,
      mimetype: String(media.mimetype || "").split(";")[0],
      caption: media.caption || "",
      seconds: Number(media.seconds || media.duration || 0) || 0,
      thumb: typeof media.jpegThumbnail === "string" ? media.jpegThumbnail : "",
      transcript: row.speechToText || media.transcript || inner.speechToText || "",
      key: { id, remoteJid: key.remoteJid || jid, fromMe: !!key.fromMe },
    });
  }
  messages.sort((a, b) => (a.at || 0) - (b.at || 0));
  return { messages: messages.slice(-80) };
}

export async function fetchEvolutionMedia({ url, instance, key, message, convertToMp4 = false }) {
  const base = cleanEvoUrl(url);
  const inst = String(instance || "").trim();
  const apikey = String(key || "").trim();
  if (!base || !inst || !apikey || !message?.key?.id) {
    throw new EvoError("Falta a mensagem de mídia.", 400);
  }
  assertHttpUrl(base);
  const res = await evoFetch(base, `/chat/getBase64FromMediaMessage/${encodeURIComponent(inst)}`, apikey, {
    method: "POST",
    body: { message: { key: message.key }, convertToMp4: !!convertToMp4 },
  });
  throwAuth(res);
  if (!res.ok) {
    throw new EvoError(messageFromBody(res.json, `Evolution ${res.status}`), res.status);
  }
  const raw = res.json?.base64 || res.json?.data || "";
  const base64 = String(raw).replace(/^data:[^;]+;base64,/, "");
  if (!base64) throw new EvoError("A Evolution não devolveu a mídia.", 502);
  const mimetype = String(res.json?.mimetype || "application/octet-stream").split(";")[0];
  return { base64, mimetype, caption: res.json?.caption || "" };
}

export async function transcribeEvolutionAudio({ url, instance, key, openai, message }) {
  const openaiKey = String(openai || "").trim();
  if (!openaiKey) {
    throw new EvoError("Cole a chave Groq em Ajustes para transcrever áudio.", 400);
  }
  const media = await fetchEvolutionMedia({ url, instance, key, message, convertToMp4: false });
  const mime = media.mimetype || "audio/ogg";
  const ext = /mpeg|mp3/i.test(mime) ? "mp3" : /wav/i.test(mime) ? "wav" : /mp4|m4a/i.test(mime) ? "m4a" : "ogg";
  const bin = Buffer.from(media.base64, "base64");
  const form = new FormData();
  form.append("file", new Blob([bin], { type: mime }), `audio.${ext}`);
  form.append("language", "pt");
  const endpoint = openaiKey.startsWith("gsk_")
    ? "https://api.groq.com/openai/v1/audio/transcriptions"
    : "https://api.openai.com/v1/audio/transcriptions";
  const model = openaiKey.startsWith("gsk_") ? "whisper-large-v3" : "whisper-1";
  form.set("model", model);
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${openaiKey}` },
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new EvoError(data.error?.message || `Transcrição ${res.status}`, res.status);
  }
  const text = data.text || data.transcript || "";
  if (!text) throw new EvoError("A transcrição veio vazia.", 502);
  return { text };
}

function pictureCandidates(number) {
  const raw = String(number || "").trim();
  const user = bareUser(raw);
  const digits = user.replace(/\D/g, "");
  const out = [];
  const add = (v) => { if (v && !out.includes(v)) out.push(v); };
  add(raw);
  add(user);
  add(digits);
  if (looksLikePhoneDigits(digits)) add(`${digits}@s.whatsapp.net`);
  if (isLidJid(raw)) add(`${user}@lid`);
  return out;
}

export async function fetchEvolutionPicture({ url, instance, key, number }) {
  const base = cleanEvoUrl(url);
  const inst = String(instance || "").trim();
  const apikey = String(key || "").trim();
  const candidates = pictureCandidates(number);
  if (!base || !inst || !apikey || !candidates.length) {
    throw new EvoError("Falta URL, instância, API key ou número.", 400);
  }
  assertHttpUrl(base);
  const path = `/chat/fetchProfilePictureUrl/${encodeURIComponent(inst)}`;
  let last = null;
  for (const n of candidates) {
    const res = await evoFetch(base, path, apikey, { method: "POST", body: { number: n } });
    last = res;
    throwAuth(res);
    if (!res.ok) continue;
    const pic = res.json?.profilePictureUrl || res.json?.profilePicUrl || res.json?.url || "";
    if (pic) return { profilePicUrl: pic };
  }
  if (last && (last.status === 401 || last.status === 403)) {
    throw new EvoError("API key recusada pela Evolution.", last.status);
  }
  return { profilePicUrl: "" };
}

export async function proxyPhoto(src) {
  let parsed;
  try {
    parsed = new URL(String(src || ""));
  } catch {
    throw new EvoError("URL da foto inválida.", 400);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new EvoError("Foto precisa ser http ou https.", 400);
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(parsed.href, {
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        Accept: "image/*,*/*",
        "User-Agent": "Mozilla/5.0",
      },
    });
    if (!res.ok) throw new EvoError("Foto indisponível.", res.status);
    const type = (res.headers.get("content-type") || "image/jpeg").split(";")[0];
    if (type && !type.startsWith("image/") && type !== "application/octet-stream") {
      throw new EvoError("O arquivo não é uma imagem.", 415);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (!buf.length) throw new EvoError("Foto vazia.", 502);
    return { type: type.startsWith("image/") ? type : "image/jpeg", buf };
  } catch (err) {
    if (err instanceof EvoError) throw err;
    if (err?.name === "AbortError") throw new EvoError("A foto demorou demais.", 504);
    throw new EvoError("Não deu para carregar a foto.", 502, String(err?.message || err));
  } finally {
    clearTimeout(timer);
  }
}
